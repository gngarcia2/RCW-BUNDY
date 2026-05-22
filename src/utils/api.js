// API utilities for communicating with Google Apps Script backend

// Get the Apps Script URL from environment variables
// Set VITE_GOOGLE_APPS_SCRIPT_URL in your .env.local file
const APPS_SCRIPT_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || '';

/**
 * Submit attendance record to Google Sheets via Apps Script
 * @param {Object} attendanceData - The attendance record to submit
 * @returns {Promise<Object>} Response from Apps Script
 */
export async function submitAttendanceToSheets(attendanceData) {
  // If no Apps Script URL configured, skip backend submission
  // Data will still be saved locally
  if (!APPS_SCRIPT_URL) {
    console.log('Apps Script URL not configured. Attendance saved locally only.');
    return { success: true, local: true };
  }

  try {
    // Use text/plain to avoid CORS preflight — Apps Script doesn't handle OPTIONS requests.
    // The body is still valid JSON; Apps Script parses it via e.postData.contents.
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(attendanceData)
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error submitting to Google Sheets:', error);
    return {
      success: false,
      error: error.message,
      note: 'Data saved locally. Will sync when connection is restored.'
    };
  }
}

/**
 * Fetch all attendance records from Google Sheets
 * @returns {Promise<Object>} { success, data: Array } or { success: false, error }
 */
export async function getAttendanceFromSheets() {
  if (!APPS_SCRIPT_URL) {
    return { success: false, error: 'Apps Script URL not configured.' };
  }

  try {
    const response = await fetch(`${APPS_SCRIPT_URL}?action=getAll`);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching from Google Sheets:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get attendance summary from Google Sheets
 * @param {string} startDate - Start date in yyyy-MM-dd format
 * @param {string} endDate - End date in yyyy-MM-dd format
 * @returns {Promise<Object>} Summary of attendance
 */
export async function getAttendanceSummary(startDate, endDate) {
  if (!APPS_SCRIPT_URL) {
    console.log('Apps Script URL not configured.');
    return {};
  }

  try {
    const url = `${APPS_SCRIPT_URL}?action=getSummary&startDate=${startDate}&endDate=${endDate}`;
    const response = await fetch(url);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching summary:', error);
    return {};
  }
}

/**
 * Compress image before upload
 * @param {string} base64Image - Base64 encoded image
 * @param {number} quality - Compression quality (0-1)
 * @returns {Promise<string>} Compressed base64 image
 */
export async function compressImage(base64Image, quality = 0.75) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64Image;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.drawImage(img, 0, 0);
      
      const compressed = canvas.toDataURL('image/jpeg', quality);
      resolve(compressed);
    };
    
    img.onerror = () => {
      console.error('Error loading image for compression');
      resolve(base64Image); // Return original if compression fails
    };
  });
}

/**
 * Calculate hours between two times
 * @param {string} timeIn - Time in HH:mm:ss format
 * @param {string} timeOut - Time out in HH:mm:ss format
 * @param {string} date - Date in yyyy-MM-dd format
 * @returns {number} Hours worked (rounded to 2 decimals)
 */
export function calculateHours(timeIn, timeOut, date) {
  if (!timeIn || !timeOut) return 0;

  try {
    const inTime = new Date(`${date}T${timeIn}`);
    const outTime = new Date(`${date}T${timeOut}`);
    const hours = (outTime - inTime) / (1000 * 60 * 60);
    return Math.max(0, hours).toFixed(2);
  } catch (error) {
    console.error('Error calculating hours:', error);
    return 0;
  }
}

/**
 * Check if time is late (after 9:00 AM)
 * @param {string} timeIn - Time in HH:mm:ss format
 * @returns {boolean} True if late
 */
export function isLateTime(timeIn) {
  if (!timeIn) return false;

  try {
    const [hours, minutes] = timeIn.split(':').map(Number);
    // Default late time is 9:00 AM
    return hours >= 9 && minutes > 0;
  } catch (error) {
    console.error('Error checking late time:', error);
    return false;
  }
}

/**
 * Check for duplicate time-in on same day
 * @param {string} date - Date in yyyy-MM-dd format
 * @param {string} internId - Intern ID
 * @returns {boolean} True if already timed in
 */
export function checkDuplicateTimeIn(date, internId) {
  try {
    const attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    const duplicate = attendance.find(
      a => a.date === date && a.internId === internId && a.timeIn
    );
    return !!duplicate;
  } catch (error) {
    console.error('Error checking duplicate:', error);
    return false;
  }
}

/**
 * Export attendance data to CSV format
 * @param {Array} data - Attendance records
 * @returns {string} CSV formatted string
 */
export function exportToCSV(data) {
  const headers = [
    'Intern ID',
    'Intern Name',
    'Date',
    'Time In',
    'Time Out',
    'Hours',
    'Late',
    'Device'
  ];

  let csv = headers.join(',') + '\n';

  data.forEach(record => {
    let hours = 0;
    if (record.timeIn && record.timeOut) {
      const timeIn = new Date(`${record.date}T${record.timeIn}`);
      const timeOut = new Date(`${record.date}T${record.timeOut}`);
      hours = ((timeOut - timeIn) / (1000 * 60 * 60)).toFixed(2);
    }

    const row = [
      `"${record.internId}"`,
      `"${record.internName}"`,
      `"${record.date}"`,
      `"${record.timeIn || ''}"`,
      `"${record.timeOut || ''}"`,
      `"${hours || ''}"`,
      `"${record.isLate ? 'Yes' : 'No'}"`,
      `"${record.device || ''}"`
    ];

    csv += row.join(',') + '\n';
  });

  return csv;
}

/**
 * Download CSV file to user's computer
 * @param {string} csvContent - CSV formatted content
 * @param {string} filename - Name of the file to download
 */
export function downloadCSV(csvContent, filename = 'attendance.csv') {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Get browser/device information
 * @returns {string} Device identifier
 */
export function getDeviceInfo() {
  const ua = navigator.userAgent;
  if (/mobile|android|iphone|ipad|phone/i.test(ua.toLowerCase())) {
    return 'Mobile';
  } else if (/tablet/i.test(ua.toLowerCase())) {
    return 'Tablet';
  } else {
    return 'Desktop';
  }
}

/**
 * Format time to HH:mm:ss format
 * @param {Date} date - JavaScript Date object
 * @returns {string} Formatted time string
 */
export function formatTime(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * Format date to yyyy-MM-dd format
 * @param {Date} date - JavaScript Date object
 * @returns {string} Formatted date string
 */
export function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
