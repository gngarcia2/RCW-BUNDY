# RCW Interns Attendance System

A modern, production-ready web-based attendance tracking system with photo verification for the Research and Creative Work Division.

## 🎯 Features

### Core Functionality
- ✅ **Photo-Based Attendance**: Time In/Out with selfie verification
- ✅ **Real-time Tracking**: Live timestamp recording
- ✅ **Attendance Dashboard**: View history and statistics
- ✅ **Admin Panel**: Comprehensive attendance management
- ✅ **Late Detection**: Automatic flagging of late arrivals
- ✅ **Hours Calculation**: Automatic total hours worked tracking

### Technology Stack
- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS 3
- **Backend**: Google Apps Script
- **Database**: Google Sheets
- **Storage**: Google Drive
- **Deployment**: Netlify
- **Icons**: Lucide React

### Admin Features
- 📊 Real-time statistics dashboard
- 🔍 Search and filter attendance records
- 📸 View captured selfies inline
- 📥 Export to CSV/Excel
- 🗑️ Edit and delete records
- 📱 Fully responsive design

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- Google Account (for Sheets, Drive, and Apps Script)

### 1. Install Dependencies
```bash
cd "c:\Users\ADMIN\OneDrive\Documents\GMG\RCW ATTENDANCE"
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Opens at `http://localhost:3000`

### 3. Test the App
- **Login as Demo Intern**: Use any email ending in @rcw.edu
- **Login as Demo Admin**: upri.rcw@up.edu.ph or gngarcia2@up.edu.ph / admin123

### 4. Build for Production
```bash
npm run build
```

### 5. Deploy to Netlify
See [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md) for detailed instructions.

---

## 📖 Complete Setup Guide

Follow [SETUP.md](SETUP.md) for:
- Detailed frontend setup
- Google Apps Script backend configuration
- Google Drive & Sheets integration
- Netlify deployment steps
- Post-deployment configuration
- Troubleshooting guide

---

## 📁 Project Structure

```
RCW ATTENDANCE/
├── src/
│   ├── pages/
│   │   ├── Login.jsx              # Authentication
│   │   ├── Dashboard.jsx          # Intern dashboard
│   │   ├── AttendanceTracker.jsx  # Camera & time tracking
│   │   └── AdminDashboard.jsx     # Admin panel
│   ├── utils/
│   │   └── api.js                 # API utilities
│   ├── App.jsx                    # Main app router
│   ├── index.css                  # Global styles
│   └── main.jsx                   # React entry point
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind configuration
├── google-apps-script.js          # Backend logic
├── SETUP.md                       # Complete setup guide
└── NETLIFY_DEPLOYMENT.md          # Deployment instructions
```

---

## 🔐 Demo Login Credentials

### Admin Access
- **Email**: upri.rcw@up.edu.ph or gngarcia2@up.edu.ph
- **Password**: admin123
- **Access**: Full admin dashboard with all analytics

### Intern Access
- **Email**: Any email ending in @rcw.edu (e.g., john.doe@rcw.edu)
- **Password**: Any password 6+ characters
- **Access**: Time In/Out, view personal dashboard

---

## 🎬 How to Use

### For Interns

1. **Login**: Use your @rcw.edu email
2. **Time In**: Click "Time In", take a selfie, submit
3. **Work**: Proceed with your assigned tasks
4. **Time Out**: Click "Time Out", take another selfie, submit
5. **View History**: Check your attendance dashboard

### For Admins

1. **Login**: Use upri.rcw@up.edu.ph or gngarcia2@up.edu.ph credentials
2. **Dashboard**: View real-time statistics
3. **Search**: Find records by name or date
4. **View Photos**: Click eye icon to see captured selfies
5. **Export**: Download attendance data as CSV
6. **Manage**: Edit or delete incorrect records

---

## 🔧 Configuration

### Environment Variables

Create `.env.local` in project root (see `.env.local.example`):
```
VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/d/...
VITE_SPREADSHEET_ID=YOUR_SPREADSHEET_ID
VITE_ADMIN_EMAILS=upri.rcw@up.edu.ph,gngarcia2@up.edu.ph
```

### Customize Late Time

Edit `src/pages/AttendanceTracker.jsx`:
```javascript
// Change from 9:00 AM to your preferred time
if (hour >= 9 && minute > 0) {
  todayRecord.isLate = true;
}
```

---

## 📊 Database Schema

Google Sheets columns:
| Timestamp | Date | Intern ID | Intern Name | Time In | Time Out | Device | Photo Time In | Photo Time Out | Late |
|-----------|------|-----------|-------------|---------|----------|--------|---------------|----------------|------|

---

## 🌐 Deployment

### Quick Deploy
1. Build: `npm run build`
2. Upload `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)
3. Get live URL instantly

### Full Guide
See [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md)

### Deployed URL Example
`https://rcw-attendance-system.netlify.app`

---

## 🔒 Security Features

✅ Photo-based verification
✅ Duplicate time-in prevention
✅ Automatic late detection
✅ HTTPS encryption (automatic on Netlify)
✅ Google Drive photo privacy
✅ Secure Google Sheets access
✅ Device fingerprinting

---

## 📱 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome/Edge | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support |
| Mobile Safari (iOS) | ✅ Full Support |
| Chrome Mobile | ✅ Full Support |

---

## 🚨 Troubleshooting

### Camera Not Working?
- Check browser permissions
- Ensure HTTPS connection
- Try different browser
- Clear cache and cookies

### Photos Not Saving?
- Verify Google Drive folder permissions
- Check Apps Script deployment URL
- Review error logs in browser console

### Google Sheet Not Updating?
- Confirm Spreadsheet ID is correct
- Run `initializeSpreadsheet()` in Apps Script
- Check deployment has "Anyone" access

See [SETUP.md](SETUP.md#troubleshooting) for more solutions.

---

## 📞 Support & Maintenance

### Regular Tasks
- Weekly: Check error logs
- Monthly: Review attendance reports
- Quarterly: Backup records
- Annually: Update security settings

### Troubleshooting Steps
1. Check browser console (F12)
2. Review Google Apps Script logs
3. Check Netlify deployment logs
4. Verify Google Sheets permissions

---

## 📝 File Structure by Function

| File | Purpose |
|------|---------|
| `AttendanceTracker.jsx` | Camera capture & submission |
| `AdminDashboard.jsx` | Admin panel & reporting |
| `google-apps-script.js` | Backend & Google Sheets sync |
| `api.js` | Utility functions |
| `App.jsx` | Routing & state management |
| `SETUP.md` | Complete configuration guide |

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#2563eb',    // Blue
  secondary: '#1e40af',  // Dark Blue
  accent: '#f59e0b'      // Amber
}
```

### Title & Branding
Edit `App.jsx` header:
```javascript
<h1 className="text-2xl font-bold">RCW Attendance System</h1>
```

### Late Time
Edit `AttendanceTracker.jsx`:
```javascript
if (hour >= 9 && minute > 0) {  // Change 9 to your preferred hour
```

---

## 📊 Analytics Available

- Days present (per intern)
- Late arrivals count
- Average hours worked
- Total hours per week/month
- Department-wide statistics
- Attendance trends

---

## 🔄 Data Flow

```
Intern Takes Selfie
         ↓
Preview Photo
         ↓
Submit Attendance
         ↓
Save to localStorage (immediate)
         ↓
Send to Google Apps Script (async)
         ↓
Upload Photo to Google Drive
         ↓
Record in Google Sheets
         ↓
Admin View in Dashboard
```

---

## 🚀 Next Steps

1. **Setup**: Follow [SETUP.md](SETUP.md)
2. **Configure Google Services**: Set up Sheets, Drive, Apps Script
3. **Deploy**: Use [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md)
4. **Share**: Distribute URL to interns and admins
5. **Monitor**: Check dashboard regularly

---

## 📄 License

Built for Research and Creative Work Division
© 2024

---

## 🎓 Tech Stack Details

### Frontend Libraries
- **React**: UI framework
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first CSS
- **Lucide React**: Icon library
- **date-fns**: Date formatting
- **Axios**: HTTP client (optional)

### Google Services
- **Google Sheets API**: Database
- **Google Drive API**: Photo storage
- **Google Apps Script**: Serverless backend

### Deployment
- **Netlify**: Hosting & deployment
- **GitHub**: Version control (optional)

---

## 🎯 Key Features at a Glance

| Feature | Details |
|---------|---------|
| **Photo Verification** | Selfie required for each attendance |
| **Real-time Tracking** | Instant timestamp recording |
| **Duplicate Prevention** | Can't time-in twice per day |
| **Late Detection** | Automatic flagging of late arrivals |
| **Hours Calculation** | Auto-calculated time worked |
| **Admin Dashboard** | Comprehensive reporting & analytics |
| **CSV Export** | Download attendance data |
| **Mobile Responsive** | Works on phones and tablets |
| **Offline Support** | Data saved locally if offline |
| **Dark Mode** | Toggle dark/light theme |

---

## 🆘 Getting Help

1. **Documentation**: Check SETUP.md and NETLIFY_DEPLOYMENT.md
2. **Browser Console**: Press F12 to see error messages
3. **Google Apps Script Logs**: Check editor for backend errors
4. **Netlify Dashboard**: View deployment logs

---

## Version Info

- **Version**: 1.0.0
- **Last Updated**: 2024
- **Status**: Production-Ready

---

**Ready to deploy? Start with [SETUP.md](SETUP.md)** 🚀
