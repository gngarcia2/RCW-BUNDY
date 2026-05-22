# Admin Guide - RCW Attendance System

## Overview

This guide is for system administrators responsible for managing and monitoring the RCW Interns Attendance System.

---

## Table of Contents

1. [Login & Access](#login--access)
2. [Dashboard Features](#dashboard-features)
3. [Managing Attendance](#managing-attendance)
4. [Reporting & Analytics](#reporting--analytics)
5. [Handling Disputes](#handling-disputes)
6. [System Maintenance](#system-maintenance)
7. [Troubleshooting](#troubleshooting)

---

## Login & Access

### Admin Login

1. Go to your application URL (e.g., `https://rcw-attendance-system.netlify.app`)
2. Enter email: `upri.rcw@up.edu.ph` or `gngarcia2@up.edu.ph`
3. Enter password: (your configured password)
4. Click "Login"

### Access Levels

- **Full Admin**: Can view, edit, delete all records
- **Limited Admin**: Can view records only (set per user)
- **Intern**: Can only access own attendance

### Changing Admin Credentials

In production, update the authentication logic in `src/pages/Login.jsx` or integrate with your organization's authentication system.

---

## Dashboard Features

### 1. Statistics Cards

Located at the top of the admin dashboard.

**Total Interns**
- Shows total number of registered interns
- Updated daily
- Click to see full intern list

**Present Today**
- Interns who have timed in today
- Real-time count
- Updates as submissions come in

**Late Today**
- Interns who timed in after 9:00 AM
- Helps monitor punctuality
- Customize late time threshold

**Average Hours/Day**
- Average hours worked by interns today
- Calculated from completed time in/out pairs
- Useful for workload analysis

---

### 2. Search & Filter Panel

**Search by Name or ID**
- Type intern's full name or ID
- Auto-filters table results
- Case-insensitive search

**Filter by Date**
- Select specific date
- Shows all records from that day
- Useful for daily reports

**Export CSV**
- Download all filtered records
- Opens in Excel/Sheets
- Includes all details

---

### 3. Attendance Table

Shows complete attendance records with columns:

| Column | Details |
|--------|---------|
| **Intern** | Name and ID |
| **Date** | Formatted date |
| **Time In** | Arrival time (HH:mm:ss) |
| **Time Out** | Departure time (HH:mm:ss) |
| **Hours** | Calculated hours worked |
| **Status** | Late/Present/Absent |
| **Actions** | View photos, delete record |

---

### 4. Photo Viewer

**View Captured Photos**
1. Click eye icon (👁️) in any row
2. Modal opens showing:
   - Time In photo (if captured)
   - Time Out photo (if captured)
   - Record details (device, status)
3. Photos are full-size preview
4. Can use to verify identity
5. Can screenshot if needed

**Photo Verification Process**
- Review for clarity
- Verify intern is in photo
- Check timestamp matches
- Note any anomalies
- Flag if suspicious

---

## Managing Attendance

### Editing Records

Currently, records are view-only. To edit:
1. Delete incorrect record (click trash icon)
2. Ask intern to resubmit
3. Or manually re-enter if critical error

### Deleting Records

**Steps:**
1. Find record in table
2. Click trash icon (🗑️)
3. Confirm deletion
4. Record is removed from database

**Warning:** Deletion is permanent. Verify before deleting.

### Common Issues

**Duplicate Time-In**
- System prevents multiple time-ins per day
- If intern submits twice, second submission blocked
- Ask intern to clear browser cache and try again

**Wrong Time Recorded**
- Delete the record
- Ask intern to resubmit
- Or manually update in Google Sheets

**Missing Photos**
- Check if browser blocked camera access
- Ask intern to resubmit with camera permission granted
- Photos appear in Google Drive folder

---

## Reporting & Analytics

### Daily Report

Generate daily attendance:
1. Set date filter to today
2. Click "Export CSV"
3. Open in Excel/Google Sheets
4. Analyze data

**Metrics to Review:**
- Total attendance count
- Punctuality (on time vs. late)
- Average hours
- Any missing records

### Weekly Report

1. Set date range: Monday - Friday
2. Export CSV
3. Create summary:
   - Total hours per intern
   - Late arrivals per intern
   - Attendance rate

### Monthly Report

For end-of-month reporting:
1. Filter by month
2. Export CSV
3. Create comprehensive report:
   - Attendance rate per intern
   - Total hours worked
   - Trends and patterns
   - Recognition for perfect attendance

### Custom Reports

Using exported CSV:
1. Open in Excel/Google Sheets
2. Create pivot tables
3. Generate charts
4. Create custom filters
5. Share with supervisors

---

## Handling Disputes

### Late Arrival Dispute

**Scenario:** Intern claims system marked them late incorrectly

**Steps:**
1. Review the submitted time in the sheet
2. Check captured photo for context
3. If legitimate error:
   - Delete record
   - Ask intern to resubmit
   - Or manually update time in Google Sheets
4. If false claim:
   - Keep record as-is
   - Document in notes
   - Inform intern of correct time

### Missing Attendance

**Scenario:** Intern claims they were present but no record

**Steps:**
1. Search for that date
2. If truly missing:
   - Ask intern to resubmit if time is critical
   - Or manually add record in Google Sheets
   - Note the reason (system downtime, etc.)
3. If intern was actually absent:
   - Inform them of absence
   - Follow your organization's policies

### Submission Issues

**Scenario:** Photo upload failed

**Steps:**
1. Ask intern to try again:
   - Clear browser cache
   - Close and reopen browser
   - Try on different device
2. If continues:
   - Check internet connection
   - Verify Google Apps Script is deployed
   - Check browser console for errors
3. As backup:
   - Manually record time
   - Ask intern to submit photo separately

### Suspicious Activity

**Scenario:** Multiple time-ins in short period, same photo, unusual patterns

**Steps:**
1. Review photos carefully
2. Compare with previous submissions
3. If fraud suspected:
   - Document evidence
   - Flag record with notes
   - Inform supervisor
   - Follow organization policy
4. Consider disabling intern account

---

## System Maintenance

### Daily Maintenance (5 min)

- [ ] Check for new submissions
- [ ] Review any error messages in browser
- [ ] Note any unusual patterns
- [ ] Quick spot-check of photos

### Weekly Maintenance (30 min)

- [ ] Review attendance summary
- [ ] Backup critical data
- [ ] Check Google Sheet for anomalies
- [ ] Monitor Google Drive storage usage
- [ ] Review system logs

### Monthly Maintenance (1 hour)

- [ ] Generate attendance report
- [ ] Archive old photos (optional)
- [ ] Clean up test records
- [ ] Update admin notes
- [ ] Test backup procedures
- [ ] Verify Google Sheets sync

### Quarterly Maintenance (2 hours)

- [ ] Security review
- [ ] Update system documentation
- [ ] Review and optimize Google Sheets
- [ ] Plan for capacity growth
- [ ] Update late time threshold if needed
- [ ] Review user feedback

### Annual Maintenance (4 hours)

- [ ] Full system audit
- [ ] Archive old records
- [ ] Update all credentials
- [ ] Review and update security settings
- [ ] Plan system upgrades
- [ ] Generate annual report

---

### Backup Procedures

**Manual Backup:**
1. Go to Admin Dashboard
2. Set date filter to all records
3. Click "Export CSV"
4. Save file with date: `attendance-backup-2024-01-15.csv`
5. Store in safe location (Google Drive, Dropbox, etc.)

**Automated Backup (via Google Sheets):**
1. Google Sheets automatically saves all changes
2. All versions accessible via Version history
3. Right-click on sheet → Version history
4. Can restore previous versions if needed

**Backup Schedule:**
- Daily: Automatic in Google Sheets
- Weekly: Export CSV to backup folder
- Monthly: Archive CSV files
- Quarterly: Full system backup

---

## Google Sheets Management

### Accessing Google Sheet

1. Open your Google Sheet (saved URL)
2. You'll see columns:
   - Timestamp, Date, Intern ID, Intern Name
   - Time In, Time Out, Device
   - Photo URLs, Late flag

### Data Validation

**Check for:**
- ✓ All required fields filled
- ✓ Times in HH:mm:ss format
- ✓ Dates in yyyy-MM-dd format
- ✓ Photo URLs are valid links
- ✓ No duplicate entries

### Correcting Data

1. Open Google Sheet
2. Find the row to edit
3. Click cell to edit directly
4. Make correction
5. Press Enter

### Creating Formulas

**Calculate total hours:**
```
=TIMEVALUE(TimeOut) - TIMEVALUE(TimeIn)
```

**Count late arrivals:**
```
=COUNTIF(Late_Column, "Yes")
```

**Average hours:**
```
=AVERAGE(Hours_Column)
```

---

## System Settings

### Accessing Settings

Settings are in `.env.local` file (not visible to users):

**Late Arrival Time**
- Default: 9:00 AM
- To change: Edit `AttendanceTracker.jsx`

**Admin Email Addresses**
- Used for notifications
- Configure in environment variables

**Google Sheets/Drive IDs**
- Set during initial setup
- Change if migrating sheets

---

## Troubleshooting

### Dashboard Not Loading

**Problem:** Blank page or error

**Solutions:**
1. Refresh page (Ctrl+F5)
2. Clear browser cache
3. Log out and log back in
4. Try different browser
5. Check internet connection
6. Check browser console (F12)

### Can't View Photos

**Problem:** Photos show as broken links

**Solutions:**
1. Verify Google Drive folder is public
2. Check photo URLs in Google Sheets are valid
3. Ensure Google Drive hasn't run out of storage
4. Try downloading photo directly from Drive

### Attendance Not Recording

**Problem:** Records appear in dashboard but not in Google Sheets

**Solutions:**
1. Check Apps Script deployment URL
2. Verify SPREADSHEET_ID is correct
3. Check Google Sheets permissions
4. Review Apps Script logs for errors
5. Try a test submission

### Export CSV Not Working

**Problem:** Download button doesn't work or file is empty

**Solutions:**
1. Use Chrome/Firefox for best compatibility
2. Check popup blocker
3. Try filtered export (smaller dataset)
4. Manually download from Google Sheets
5. Check browser console for errors

### App Very Slow

**Problem:** Dashboard takes long to load

**Solutions:**
1. Browser has too many tabs open - close some
2. Internet connection slow - move closer to router
3. Google Drive has many photos - archive old ones
4. Clear browser cache
5. Use different browser

### Google Sheets Not Syncing

**Problem:** New submissions appear in app but not in Google Sheets

**Solutions:**
1. Wait 5 minutes - there can be a delay
2. Refresh Google Sheets (press F5)
3. Check Apps Script logs for errors
4. Verify deployment URL is correct
5. Restart the application

---

## User Support Guide

### Common Intern Questions

**Q: Why does the system need a photo?**
A: To verify identity and prevent unauthorized submissions.

**Q: Can I time in from my phone?**
A: Yes! The app works on all devices with a camera and internet.

**Q: What if the camera doesn't work?**
A: Check browser permissions, try a different browser, or let an admin know.

**Q: Can I edit my time if it's wrong?**
A: Contact an admin who can delete and help you resubmit.

**Q: How do I know if I was marked late?**
A: Check your dashboard - it shows your status with the clock timestamp.

### Admin Support Template

For helping interns:

```
Intern Name: _______________
Issue Type: [ ] Camera [ ] Upload [ ] Late Dispute [ ] Missing Record [ ] Other

Issue Description:
_________________________________________________________________

Steps Taken:
1. ___________________________________________________________
2. ___________________________________________________________
3. ___________________________________________________________

Resolution:
_________________________________________________________________

Date: ____________     Admin: _______________
```

---

## Performance Monitoring

### Key Metrics to Track

1. **Submission Success Rate**
   - Target: 99%+
   - Calculate: (Successful submissions / Total attempts) × 100

2. **System Uptime**
   - Target: 99.5%+
   - Check Netlify dashboard

3. **Average Response Time**
   - Target: <2 seconds
   - Check browser Network tab

4. **Storage Usage**
   - Monitor Google Drive usage
   - Consider archiving old photos monthly

5. **Attendance Rate**
   - Track attendance percentage
   - Identify trends

---

## Escalation Procedures

### Level 1 Issues (Resolve immediately)
- Missing attendance records
- Photo upload failures
- Login problems

**Escalate to:** Supervisor if unresolved in 1 hour

### Level 2 Issues (Investigate)
- Suspected fraudulent submissions
- Data discrepancies
- System performance problems

**Escalate to:** IT Manager

### Level 3 Issues (Critical)
- Data loss
- System down for >1 hour
- Security breach

**Escalate to:** Department Head + IT Director

---

## Security Checklist

- [ ] Only share login credentials with authorized staff
- [ ] Use strong, unique admin password
- [ ] Enable browser password manager
- [ ] Log out after each use
- [ ] Don't share credentials via email
- [ ] Regularly review access logs
- [ ] Monitor for suspicious activity
- [ ] Keep Google Account secure
- [ ] Enable two-factor authentication if available

---

## Compliance & Record Keeping

### Data Privacy

- Photos are stored in private Google Drive folder
- Access limited to Google Apps Script service account
- Comply with your organization's data policies
- FERPA compliant (if education institution)
- Consider GDPR if applicable

### Record Retention

- Keep current academic year + 1 previous year
- Archive older records separately
- Delete photos after retention period
- Keep Google Sheets backup copies
- Document any record deletions

### Audit Trail

- All submissions timestamped
- Device information recorded
- Admin actions can be logged
- Changes to records documented

---

## Contact & Support

### Internal Support Chain

1. **First Line**: System Admin (you)
2. **Second Line**: IT Department
3. **Third Line**: Google Support for Sheets/Drive

### External Resources

- [Netlify Support](https://support.netlify.com)
- [Google Sheets Help](https://support.google.com/docs)
- [Google Drive Help](https://support.google.com/drive)

### Documentation

Keep handy:
- [ ] SETUP.md - System setup details
- [ ] DEPLOYMENT_CHECKLIST.md - Deployment reference
- [ ] This Admin Guide
- [ ] List of important IDs (Spreadsheet, Drive, etc.)
- [ ] List of admin email addresses

---

## Tips & Tricks

### Faster Reporting
- Keep a template Excel file with formulas
- Use Google Sheets pivot tables
- Create custom views for different reports

### Spotting Fraud
- Look for identical photos on different dates
- Check timestamps for logical time ranges
- Monitor for pattern anomalies
- Track by device/browser

### User Management
- Keep a list of active interns
- Archive records for graduated students
- Update contact information quarterly
- Plan ahead for new semesters

---

## Feedback & Improvements

To improve the system:
1. Collect user feedback
2. Document issues and suggestions
3. Prioritize improvements
4. Plan updates monthly
5. Test before deploying

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024 | Initial release |

---

**Keep this guide accessible to all admins!** 📖

For questions not answered here, refer to SETUP.md or contact your IT department.
