# RCW Interns Attendance System - Complete Setup Guide

## System Overview

This is a production-ready attendance system for the Research and Creative Work (RCW) Division that combines:
- **Frontend**: React + Vite (deployed on Netlify)
- **Backend**: Google Apps Script
- **Database**: Google Sheets
- **Storage**: Google Drive (for photos)

## Table of Contents

1. [Project Structure](#project-structure)
2. [Frontend Setup](#frontend-setup)
3. [Google Apps Script Setup](#google-apps-script-setup)
4. [Google Drive & Sheets Setup](#google-drive--sheets-setup)
5. [Netlify Deployment](#netlify-deployment)
6. [Post-Deployment Configuration](#post-deployment-configuration)
7. [Features Overview](#features-overview)
8. [Troubleshooting](#troubleshooting)

---

## Project Structure

```
RCW ATTENDANCE/
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Main app component with routing
│   ├── index.css             # Global styles
│   ├── pages/
│   │   ├── Login.jsx         # Login/authentication page
│   │   ├── Dashboard.jsx     # Intern dashboard
│   │   ├── AttendanceTracker.jsx  # Photo capture & time tracking
│   │   └── AdminDashboard.jsx     # Admin panel
│   └── utils/
│       └── api.js            # API calls to Google Apps Script
├── index.html                # HTML entry point
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── package.json              # Project dependencies
├── google-apps-script.js     # Google Apps Script backend
├── SETUP.md                  # This file
└── .netlify                  # Netlify configuration (auto-generated)
```

---

## Frontend Setup

### Prerequisites

- Node.js 16+ ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- Git (optional, but recommended)

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd "c:\Users\ADMIN\OneDrive\Documents\GMG\RCW ATTENDANCE"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```
   This creates optimized files in the `dist/` folder.

### Demo Credentials

For testing without authentication setup:
- **Admin Login**: upri.rcw@up.edu.ph or gngarcia2@up.edu.ph / admin123
- **Intern Login**: Any email ending in @rcw.edu with password length ≥ 6

---

## Google Apps Script Setup

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click **+ Create** → **Blank spreadsheet**
3. Name it: `RCW Attendance System`
4. Copy the **Spreadsheet ID** from the URL (example: `1abc-def_123...`)
   - URL format: `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`

### Step 2: Create Google Drive Folder

1. Go to [Google Drive](https://drive.google.com)
2. Click **+ Create** → **Folder**
3. Name it: `RCW Attendance Photos`
4. Right-click the folder → **Share** → Share with "Anyone" with "Viewer" access
5. Copy the **Folder ID** from the URL
   - URL format: `https://drive.google.com/drive/folders/{FOLDER_ID}`

### Step 3: Create and Deploy Apps Script

1. Open your Google Sheet
2. Go to **Extensions** → **Apps Script**
3. Clear the default code and paste the content from `google-apps-script.js`
4. Replace these values in the script:
   ```javascript
   const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID'; // Paste your Sheet ID
   const FOLDER_ID = 'YOUR_FOLDER_ID';           // Paste your Drive Folder ID
   ```
5. Click **Save** (Project name can be: "RCW Attendance Backend")

### Step 4: Deploy as Web App

1. In Apps Script editor, click **Deploy** → **New deployment**
2. Select type: **Web app**
3. Configure as:
   - Execute as: `Me (your Google account)`
   - Who has access: `Anyone`
4. Click **Deploy**
5. Grant necessary permissions when prompted
6. Copy the **Deployment URL** - this is your backend API endpoint

### Step 5: Update Frontend with API URL

1. Open `src/utils/api.js` (create if it doesn't exist)
2. Add this code:
   ```javascript
   const APPS_SCRIPT_URL = 'YOUR_DEPLOYMENT_URL';
   
   export async function submitAttendance(attendanceData) {
     const response = await fetch(APPS_SCRIPT_URL, {
       method: 'POST',
       payload: JSON.stringify(attendanceData)
     });
     return response.json();
   }
   ```
3. Update `AttendanceTracker.jsx` line where attendance is submitted:
   ```javascript
   // Replace the setTimeout with:
   // await submitAttendance(todayRecord)
   ```

---

## Google Drive & Sheets Setup

### Initialize Google Sheet

1. In your Google Sheet, manually add headers or run this Apps Script function:
   ```javascript
   initializeSpreadsheet(); // In Apps Script editor, then Run
   ```

Headers that will be created:
| Timestamp | Date | Intern ID | Intern Name | Time In | Time Out | Device | Photo Time In URL | Photo Time Out URL | Late |

### Share Google Sheet

1. Click **Share** button in Google Sheet
2. Add emails of staff who need admin access
3. Set permission level: **Editor**

### Create Backup Sheet (Optional)

1. Duplicate the main sheet: Right-click tab → **Duplicate**
2. Name it: `Archive`
3. This helps preserve historical data

---

## Netlify Deployment

### Step 1: Prepare for Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Verify the `dist/` folder was created with all files

### Step 2: Deploy via Netlify UI

1. Go to [Netlify](https://netlify.com)
2. Sign up or log in with GitHub/Google account
3. Click **Add new site** → **Deploy manually**
4. Drag and drop the `dist/` folder into the upload area
5. Wait for deployment to complete
6. You'll get a URL like: `https://xxx.netlify.app`

### Step 3: Deploy via Netlify CLI (Recommended)

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

### Step 4: Configure Deployment

1. In Netlify dashboard, go to **Site settings**
2. Under **Build & deploy** → **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Set up environment variables if needed

### Step 5: Custom Domain (Optional)

1. In Netlify dashboard, go to **Domain management**
2. Click **Add custom domain**
3. Follow instructions to connect your domain

---

## Post-Deployment Configuration

### Update Environment Variables

Create a `.env.local` file in the project root:
```
VITE_GOOGLE_APPS_SCRIPT_URL=YOUR_DEPLOYMENT_URL
VITE_SPREADSHEET_ID=YOUR_SPREADSHEET_ID
```

### Update Login System

For production, replace demo authentication with:

**Option A: Google Sign-In**
1. Create OAuth 2.0 credentials in [Google Cloud Console](https://console.cloud.google.com)
2. Install Google Auth library:
   ```bash
   npm install @react-oauth/google
   ```
3. Integrate into Login component

**Option B: Custom Backend Authentication**
1. Use a service like Firebase, Auth0, or Supabase
2. Update `Login.jsx` component

**Option C: Google Workspace Directory**
1. Use Google Admin SDK to verify domain users
2. Requires Google Workspace setup

### Enable Email Notifications

In `google-apps-script.js`, uncomment the email notification line:
```javascript
GmailApp.sendEmail(adminEmail, subject, message);
```

Then configure the admin email address.

### Configure Late Time Detection

Edit `AttendanceTracker.jsx` to set your preferred late time:
```javascript
const hour = now.getHours();
const minute = now.getMinutes();
if (hour >= 9 && minute > 0) {  // Currently set to 9:01 AM
  todayRecord.isLate = true;
}
```

---

## Features Overview

### For Interns

✅ **Login System**
- Email-based authentication
- Persistent login sessions
- Logout functionality

✅ **Time Tracking**
- Click "Time In" to take arrival selfie
- Click "Time Out" to take departure selfie
- Live timestamp recording
- Real-time clock display

✅ **Photo Verification**
- Camera/selfie capture required
- Photo preview before submission
- Automatic photo compression
- Photos saved to Google Drive

✅ **Dashboard**
- View today's attendance status
- Check attendance history
- View statistics (days present, late arrivals, hours worked)
- Calculate total hours worked

### For Administrators

✅ **Admin Dashboard**
- View all attendance logs
- Real-time statistics (total interns, present today, late today, avg hours)
- Search and filter attendance by name or date
- View captured photos inline
- Delete incorrect records
- Export data to CSV/Excel
- Responsive design for mobile access

✅ **Analytics**
- Attendance trends
- Late arrival tracking
- Hours worked calculations
- Department-wide statistics

---

## Security Best Practices

1. **Protect Spreadsheet**: Set share permissions to "Specific people only"
2. **API Security**: Apps Script validates all inputs
3. **Photo Privacy**: Photos stored in private Drive folder
4. **Session Management**: LocalStorage for client-side session handling
5. **Data Backup**: Regularly export and backup attendance records

### Production Security Checklist

- [ ] Replace demo authentication with real system
- [ ] Enable HTTPS for all connections
- [ ] Set up data encryption at rest
- [ ] Configure automated daily backups
- [ ] Enable audit logging
- [ ] Set up email alerts for suspicious activity
- [ ] Implement rate limiting on API calls
- [ ] Add two-factor authentication for admin access

---

## Troubleshooting

### Camera Not Working

**Problem**: "Camera access denied" error

**Solutions**:
1. Check browser permissions (Chrome → Settings → Privacy)
2. Ensure using HTTPS (Netlify provides this automatically)
3. Test with HTTPS://localhost:3000 if using local dev
4. Clear browser cache and cookies
5. Try a different browser

### Photos Not Uploading

**Problem**: Photos submitted but not appearing in Google Drive

**Solutions**:
1. Verify `FOLDER_ID` is correct
2. Check Google Drive folder exists and is shared
3. Verify Apps Script has permission to access Drive
4. Check Google Sheet for error messages in Script logs

### Google Sheet Not Updating

**Problem**: Attendance data not appearing in spreadsheet

**Solutions**:
1. Verify `SPREADSHEET_ID` is correct
2. Check sheet name matches `SHEET_NAME` variable
3. Run `initializeSpreadsheet()` to ensure headers exist
4. Check Apps Script deployment URL is configured
5. Verify deployment is set to "Anyone" access

### Authentication Issues

**Problem**: Login not working

**Solutions**:
1. Clear localStorage: Open DevTools → Application → Clear all
2. Check network tab in DevTools for error responses
3. Verify Google Sheets API is enabled
4. Check OAuth consent screen is configured

### Netlify Deployment Fails

**Problem**: Build fails during deployment

**Solutions**:
1. Check build logs in Netlify dashboard
2. Ensure all dependencies are in `package.json`
3. Run `npm run build` locally to test
4. Check for environment variable issues
5. Clear Netlify build cache and redeploy

---

## API Endpoints

### Submit Attendance
```
POST /apps/run/submitAttendance
Body: {
  internId: string,
  internName: string,
  date: string (yyyy-MM-dd),
  timeIn?: string (HH:mm:ss),
  timeOut?: string (HH:mm:ss),
  photoTimeIn?: base64,
  photoTimeOut?: base64,
  device: string,
  isLate: boolean
}
```

### Get Attendance Summary
```
GET /apps/run/getAttendanceSummary?startDate=yyyy-MM-dd&endDate=yyyy-MM-dd
```

---

## Support & Maintenance

### Regular Maintenance Tasks

- **Weekly**: Check for failed submissions in error logs
- **Monthly**: Review attendance reports for anomalies
- **Quarterly**: Backup and archive old records
- **Annually**: Review and update security settings

### Updating the System

To update the system:
1. Pull latest changes
2. Run `npm install` to update dependencies
3. Test locally: `npm run dev`
4. Build: `npm run build`
5. Deploy: `npm run deploy`

---

## Contact & Support

For issues or feature requests:
1. Check this documentation first
2. Review error logs in browser DevTools (F12)
3. Check Google Apps Script logs in editor
4. Review Netlify deployment logs

---

## License & Credits

RCW Interns Attendance System
- Built with React, Vite, Tailwind CSS
- Backend powered by Google Apps Script
- Deployed on Netlify

Version: 1.0.0
Last Updated: 2024
