# Quick Start Guide - RCW Attendance System

## ⚡ Get Started in 5 Minutes

### Step 1: Install Dependencies (2 min)
```bash
cd "c:\Users\ADMIN\OneDrive\Documents\GMG\RCW ATTENDANCE"
npm install
```

### Step 2: Start Development Server (1 min)
```bash
npm run dev
```
Your browser will open at `http://localhost:3000`

### Step 3: Test with Demo Account (2 min)

**Try Admin Dashboard:**
- Email: `upri.rcw@up.edu.ph` or `gngarcia2@up.edu.ph`
- Password: `admin123`
- Click Login

**Try as Intern:**
- Email: `john.doe@rcw.edu`
- Password: `password123`
- Click Login

---

## 🎯 Key Actions to Try

### As Intern:
1. Click "Time In"
2. Take a photo with your webcam
3. Review and submit
4. Later: Click "Time Out"
5. View your dashboard

### As Admin:
1. View attendance statistics
2. Search for a specific intern
3. Click eye icon to view photos
4. Click download to export CSV

---

## 📦 Build for Production

```bash
npm run build
npm run deploy
```

Or manually upload the `dist/` folder to [Netlify](https://app.netlify.com/drop)

---

## 🔑 Important Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app & routing |
| `src/pages/AttendanceTracker.jsx` | Camera & time tracking |
| `src/pages/AdminDashboard.jsx` | Admin panel |
| `google-apps-script.js` | Google Sheets backend |
| `SETUP.md` | Complete setup guide |
| `NETLIFY_DEPLOYMENT.md` | Deployment instructions |

---

## 💾 Data Storage

- **Temporary**: Browser localStorage (for offline support)
- **Permanent**: Google Sheets (via Apps Script)
- **Photos**: Google Drive (from Apps Script)

---

## 📱 Test on Phone

1. Build: `npm run build`
2. Deploy to Netlify OR
3. Find your computer's IP: `ipconfig` (Windows)
4. Visit: `http://YOUR_IP:3000` on phone

---

## 🆘 Issues?

1. **Port 3000 already in use?**
   ```bash
   npm run dev -- --port 3001
   ```

2. **Camera not working?**
   - Ensure HTTPS or localhost
   - Check browser permissions
   - Try different browser

3. **Dependencies error?**
   ```bash
   rm -r node_modules
   npm install
   ```

---

## 🚀 What's Next?

1. **Full Setup**: Follow [SETUP.md](SETUP.md)
2. **Deploy**: Follow [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md)
3. **Customize**: Edit colors, late time, etc.
4. **Go Live**: Share with your team

---

## 📞 Help

- Check `SETUP.md` for detailed instructions
- Open browser console (F12) for error messages
- Check Netlify dashboard for deployment logs

---

**Ready to deploy? Follow NETLIFY_DEPLOYMENT.md next** 🚀
