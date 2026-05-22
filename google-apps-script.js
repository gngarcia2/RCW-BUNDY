// Google Apps Script for RCW Attendance System
// SETUP: Paste this entire file into Extensions > Apps Script in your Google Sheet,
// then Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
// Copy the Web App URL into your .env.local as VITE_GOOGLE_APPS_SCRIPT_URL.

const SPREADSHEET_ID = '1Vtug4UvCo1MDvfGwAFK-GlyursdwA_qe-uo4WIdA180';
const SHEET_GID = 550426661; // The specific tab in your spreadsheet

// Columns: A=Intern ID, B=Name, C=Email, D=Date, E=Time In, F=Time Out, G=Late, H=Device, I=Last Updated
const HEADERS = ['Intern ID', 'Intern Name', 'Email', 'Date', 'Time In', 'Time Out', 'Late', 'Device', 'Last Updated'];

function getSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  // Find the tab by its gid
  const sheet = ss.getSheets().find(s => s.getSheetId() === SHEET_GID) || ss.getSheets()[0];
  // Set up headers if the sheet is completely empty
  if (sheet.getLastRow() === 0) {
    const headerRow = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRow.setValues([HEADERS]);
    headerRow.setFontWeight('bold');
    headerRow.setBackground('#2563eb');
    headerRow.setFontColor('white');
  }
  return sheet;
}

// Called by the React app when an intern times in or out (POST request)
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet();
    const values = sheet.getDataRange().getValues();

    // Look for an existing row matching internId (col A=0) + date (col D=3)
    let existingRowIndex = -1;
    for (let i = 1; i < values.length; i++) {
      if (String(values[i][0]) === String(data.internId) &&
          String(values[i][3]) === String(data.date)) {
        existingRowIndex = i + 1; // 1-indexed for getRange
        break;
      }
    }

    const timestamp = new Date().toISOString();

    if (existingRowIndex === -1) {
      // First entry of the day — create a new row
      // Columns: A=Intern ID, B=Name, C=Email, D=Date, E=Time In, F=Time Out, G=Late, H=Device, I=Last Updated
      sheet.appendRow([
        data.internId   || '',
        data.internName || '',
        data.email      || '',
        data.date       || '',
        data.timeIn     || '',
        data.timeOut    || '',
        data.isLate ? 'Yes' : 'No',
        data.device     || '',
        timestamp
      ]);
    } else {
      // Update existing row — fill in Time In or Time Out without overwriting the other
      const rowRange = sheet.getRange(existingRowIndex, 1, 1, 9);
      const row = rowRange.getValues()[0];
      if (data.timeIn)  row[4] = data.timeIn;   // col E
      if (data.timeOut) row[5] = data.timeOut;   // col F
      row[6] = data.isLate ? 'Yes' : 'No';       // col G
      row[8] = timestamp;                         // col I
      rowRange.setValues([row]);
    }

    sendEmailNotification(data);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    Logger.log('doPost error: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Called by the Admin Dashboard to load all records (GET request)
function doGet(e) {
  try {
    const sheet = getSheet();
    const values = sheet.getDataRange().getValues();

    if (values.length <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify({ success: true, data: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Skip header row, map each row to a record object
    // Columns: A=Intern ID(0), B=Name(1), C=Email(2), D=Date(3), E=Time In(4), F=Time Out(5), G=Late(6), H=Device(7)
    const records = values.slice(1)
      .filter(row => row[0] && row[3]) // must have internId and date
      .map((row, i) => ({
        id:         'att-sheet-' + i,
        internId:   String(row[0] || ''),
        internName: String(row[1] || ''),
        email:      String(row[2] || ''),
        date:       String(row[3] || ''),
        timeIn:     String(row[4] || ''),
        timeOut:    String(row[5] || ''),
        isLate:     row[6] === 'Yes',
        device:     String(row[7] || '')
      }));

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, data: records }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    Logger.log('doGet error: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Send an optional email notification to admins on every attendance entry
function sendEmailNotification(data) {
  try {
    const adminEmail = 'upri.rcw@up.edu.ph,gngarcia2@up.edu.ph'; // Replace with actual admin email(s)
    const subject = `Attendance Logged - ${data.internName}`;
    const message = `
      Attendance has been logged:
      - Name: ${data.internName}
      - Date: ${data.date}
      - Time In: ${data.timeIn || 'N/A'}
      - Time Out: ${data.timeOut || 'N/A'}
      - Device: ${data.device}
    `;
    
    // Optional: Enable email notifications by uncommenting below
    // GmailApp.sendEmail(adminEmail, subject, message);
  } catch (error) {
    Logger.log('Email notification error: ' + error.toString());
  }
}

// Run this manually in the Apps Script editor to verify the deployment is working
function testDeployment() {
  const sheet = getSheet();
  Logger.log('Sheet name: ' + sheet.getName());
  Logger.log('Sheet gid: ' + sheet.getSheetId());
  Logger.log('Rows: ' + sheet.getLastRow());
  Logger.log('Deployment OK');
}
