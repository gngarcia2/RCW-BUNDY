# RCW Attendance System - Deployment Checklist

## Pre-Deployment (Week 1)

### Google Account Setup
- [ ] Have Google account ready
- [ ] Access to create Google Sheets
- [ ] Access to create Google Drive folders
- [ ] Access to Google Apps Script

### Project Setup
- [ ] Clone/download project
- [ ] Run `npm install` successfully
- [ ] Run `npm run dev` - opens at localhost:3000
- [ ] Test demo login (upri.rcw@up.edu.ph or gngarcia2@up.edu.ph / admin123)
- [ ] Test taking photo in AttendanceTracker
- [ ] View admin dashboard

### Documentation Review
- [ ] Read README.md
- [ ] Read QUICKSTART.md
- [ ] Read SETUP.md
- [ ] Read NETLIFY_DEPLOYMENT.md

---

## Google Sheets Setup (Week 1-2)

### Create Google Sheet
- [ ] Create new Google Sheet named "RCW Attendance System"
- [ ] Copy Spreadsheet ID (from URL)
- [ ] Save ID somewhere safe

### Create Google Drive Folder
- [ ] Create new folder named "RCW Attendance Photos"
- [ ] Right-click → Share with "Anyone" (Viewer access)
- [ ] Copy Folder ID (from URL)
- [ ] Save ID somewhere safe

### Setup Google Apps Script
- [ ] Open Google Sheet
- [ ] Go to Extensions → Apps Script
- [ ] Paste code from `google-apps-script.js`
- [ ] Replace SPREADSHEET_ID variable
- [ ] Replace FOLDER_ID variable
- [ ] Click Save

### Deploy Apps Script
- [ ] Click Deploy → New deployment
- [ ] Select type: Web app
- [ ] Execute as: Your Google account
- [ ] Who has access: Anyone
- [ ] Click Deploy
- [ ] Copy Deployment URL
- [ ] Save URL somewhere safe

### Test Google Integration
- [ ] Run `initializeSpreadsheet()` in Apps Script
- [ ] Verify headers appear in Google Sheet
- [ ] Verify column widths are correct

---

## Frontend Configuration (Week 2)

### Environment Variables
- [ ] Copy `.env.local.example` to `.env.local`
- [ ] Set `VITE_GOOGLE_APPS_SCRIPT_URL` to your deployment URL
- [ ] Set `VITE_SPREADSHEET_ID` to your sheet ID
- [ ] Set `VITE_ADMIN_EMAILS` with your email

### Customize Application
- [ ] Review and customize late time in AttendanceTracker.jsx
- [ ] Update colors in tailwind.config.js if desired
- [ ] Update app title in App.jsx if desired
- [ ] Test changes locally with `npm run dev`

### Test Functionality
- [ ] Test Time In flow as intern
- [ ] Verify photo is captured
- [ ] Test attendance submits to localStorage
- [ ] Test Time Out flow
- [ ] Test Admin dashboard loads
- [ ] Test search functionality
- [ ] Test export to CSV

---

## Deployment to Netlify (Week 2)

### Build Project
- [ ] Run `npm run build`
- [ ] Verify `dist/` folder created
- [ ] Verify no build errors

### Deploy to Netlify (Choose One)

**Option A: Netlify Drop (Easiest)**
- [ ] Go to [Netlify Drop](https://app.netlify.com/drop)
- [ ] Drag `dist/` folder into page
- [ ] Verify upload completes
- [ ] Copy deployment URL

**Option B: GitHub Integration**
- [ ] Push project to GitHub
- [ ] Go to [Netlify](https://app.netlify.com)
- [ ] Connect GitHub account
- [ ] Select repository
- [ ] Verify build settings
- [ ] Trigger initial deployment
- [ ] Copy deployment URL

**Option C: Netlify CLI**
- [ ] Install: `npm install -g netlify-cli`
- [ ] Login: `netlify login`
- [ ] Deploy: `netlify deploy --prod --dir=dist`
- [ ] Copy deployment URL

### Post-Deployment
- [ ] Test live URL in browser
- [ ] Test login functionality
- [ ] Test Time In/Out flow
- [ ] Test camera on live site
- [ ] Test admin dashboard
- [ ] Test on mobile phone
- [ ] Verify HTTPS is active

---

## Google Sheets Verification (Week 2-3)

### Test Data Submission
- [ ] Open live application
- [ ] Time In as test intern
- [ ] Check Google Sheet for new record
- [ ] Verify photo URL appears in sheet
- [ ] Time Out as same intern
- [ ] Verify Time Out recorded in sheet
- [ ] Check Google Drive folder for photos

### Verify Data Format
- [ ] Check Timestamp is correct
- [ ] Check Date is correct format
- [ ] Check Intern ID and Name
- [ ] Check Times are in HH:mm:ss format
- [ ] Check Device is populated
- [ ] Check Late status is correct

---

## User Training (Week 3)

### Admin Training
- [ ] Show admin dashboard overview
- [ ] Demonstrate search functionality
- [ ] Demonstrate photo viewing
- [ ] Demonstrate CSV export
- [ ] Demonstrate record deletion
- [ ] Show how to handle disputes

### Intern Training
- [ ] Explain Time In process
- [ ] Explain photo requirements
- [ ] Explain Time Out process
- [ ] Show how to view personal dashboard
- [ ] Explain what happens if camera fails

### Documentation Distribution
- [ ] Send README.md to team
- [ ] Send QUICKSTART.md to interns
- [ ] Send admin guide to administrators
- [ ] Post login credentials securely

---

## Go-Live (Week 3-4)

### 24 Hours Before
- [ ] Final testing of all features
- [ ] Verify no outstanding issues
- [ ] Confirm all admins have access
- [ ] Test attendance with real data
- [ ] Check Google Sheets calculations

### Day of Launch
- [ ] Share application URL with interns
- [ ] Share admin dashboard URL with staff
- [ ] Monitor first day of submissions
- [ ] Check for any errors or issues
- [ ] Be available for support questions

### First Week Monitoring
- [ ] Check daily for errors
- [ ] Monitor submission success rate
- [ ] Review attendance data for accuracy
- [ ] Fix any issues immediately
- [ ] Document any user feedback

---

## Post-Launch (Ongoing)

### Weekly
- [ ] Review attendance logs
- [ ] Check for duplicate submissions
- [ ] Verify photos are saving correctly
- [ ] Monitor application performance
- [ ] Check for any error messages

### Monthly
- [ ] Export and backup attendance data
- [ ] Review late arrival trends
- [ ] Check photo storage usage in Drive
- [ ] Update any user documentation
- [ ] Plan for any improvements

### Quarterly
- [ ] Full security review
- [ ] Backup all data
- [ ] Review and update late time threshold
- [ ] Plan new features
- [ ] Update documentation

### Annually
- [ ] Security audit
- [ ] Performance review
- [ ] User satisfaction survey
- [ ] Plan upgrades/improvements
- [ ] Update all credentials

---

## Troubleshooting Scenarios

### If Attendance Not Recording
- [ ] Check browser console (F12) for errors
- [ ] Check Google Apps Script logs
- [ ] Verify Apps Script deployment URL
- [ ] Verify SPREADSHEET_ID is correct
- [ ] Run `initializeSpreadsheet()` again

### If Photos Not Saving
- [ ] Check Google Drive folder permissions
- [ ] Verify FOLDER_ID is correct
- [ ] Check Drive folder exists
- [ ] Check Google Apps Script logs
- [ ] Verify photo is being captured

### If Admin Dashboard Not Loading
- [ ] Clear browser cache
- [ ] Check browser console for errors
- [ ] Verify localStorage has data
- [ ] Test in different browser
- [ ] Restart development server

### If Deployment Fails
- [ ] Check build output: `npm run build`
- [ ] Verify all dependencies installed
- [ ] Check Netlify build logs
- [ ] Verify environment variables set
- [ ] Try deploying again

---

## Important Contacts & Information

**Google Apps Script Deployment URL:**
```
_________________________________
```

**Google Spreadsheet ID:**
```
_________________________________
```

**Google Drive Folder ID:**
```
_________________________________
```

**Netlify Live URL:**
```
_________________________________
```

**Admin Email Addresses:**
```
_________________________________
```

**Late Arrival Time:**
```
_________________________________
```

---

## Sign-Off

- [ ] Project Lead Approval
- [ ] Admin Team Ready
- [ ] Documentation Complete
- [ ] Live System Testing Passed
- [ ] Ready for Production

---

**Status**: ⬜ Not Started | 🟡 In Progress | ✅ Complete

**Overall Progress**: _______% Complete

**Go-Live Date**: _______________

**Notes:**
```
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________
```

---

## Next Steps After Launch

1. Collect user feedback
2. Monitor system performance
3. Plan enhancements
4. Schedule training sessions
5. Create backup schedule

---

**Keep this checklist updated as you progress through deployment!** ✓
