# Netlify Deployment Guide for RCW Attendance System

## Quick Start Deployment (5 minutes)

### Option 1: Manual Upload (Easiest)

1. Build your project:
   ```bash
   npm install
   npm run build
   ```

2. Go to [Netlify Drop](https://app.netlify.com/drop)

3. Drag and drop the `dist/` folder into the browser window

4. Your site will be live at a temporary URL like: `https://xxx-xxx-xxx.netlify.app`

5. (Optional) Connect your GitHub to enable automatic deployments

---

### Option 2: GitHub Integration (Recommended)

#### Prerequisites:
- GitHub account
- Project pushed to a GitHub repository

#### Steps:

1. **Connect GitHub to Netlify:**
   - Go to [Netlify](https://app.netlify.com)
   - Click **Sign up** or **Log in**
   - Click **Connect to Git**
   - Choose **GitHub** and authorize Netlify

2. **Create Site from Git:**
   - Click **New site from Git**
   - Select your repository
   - Netlify auto-detects the following settings:
     - Base directory: (leave empty)
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click **Deploy site**

3. **Automatic Deployments:**
   - Every push to your main branch automatically redeploys
   - Each pull request gets a preview URL
   - Deployments take 2-5 minutes

---

### Option 3: Netlify CLI (Advanced)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

4. **Or use npm script:**
   ```bash
   npm run deploy
   ```

---

## Custom Domain Setup

1. **Purchase a domain** (if you don't have one):
   - Recommended: [Namecheap](https://www.namecheap.com), [GoDaddy](https://www.godaddy.com), [Google Domains](https://domains.google)

2. **In Netlify Dashboard:**
   - Go to **Domain management**
   - Click **Add custom domain**
   - Enter your domain name

3. **Update DNS Records:**
   - Follow Netlify's instructions
   - Point your domain's DNS to Netlify's servers
   - Wait 24-48 hours for propagation

4. **Enable HTTPS:**
   - Netlify automatically enables free SSL/TLS certificates
   - No additional setup needed

---

## Environment Variables

### Set Variables in Netlify:

1. Go to **Site settings** → **Build & deploy** → **Environment**

2. Click **Edit variables**

3. Add your variables (same as in `.env.local`):
   ```
   VITE_GOOGLE_APPS_SCRIPT_URL = https://script.google.com/macros/d/...
   VITE_SPREADSHEET_ID = YOUR_SPREADSHEET_ID
   VITE_ADMIN_EMAILS = upri.rcw@up.edu.ph,gngarcia2@up.edu.ph
   ```

4. Redeploy your site for changes to take effect

---

## Troubleshooting Deployments

### Build Fails

**Error: "npm: command not found"**
- Solution: Netlify should auto-detect Node.js 16+. Check build logs for details.

**Error: "Cannot find module X"**
- Solution: Ensure all dependencies are in `package.json`
- Run `npm install` locally and commit `package-lock.json`

**Error: "VITE_GOOGLE_APPS_SCRIPT_URL is not defined"**
- Solution: Set environment variables in Netlify Site Settings

### Site Loads Blank

**Problem: White page with no content**

Solutions:
1. Open DevTools (F12) → Console tab
2. Look for errors
3. Check that `index.html` exists in `dist/` folder
4. Ensure CSS and JavaScript files are loading (Network tab)

### Camera/Microphone Not Working

**Problem: "Permission denied" when accessing camera**

Solutions:
1. Ensure you're using HTTPS (Netlify provides this automatically)
2. Check browser permissions: Settings → Privacy
3. Grant site permission to access camera
4. Test in different browser
5. Check that site is not in an iframe

### Slow Performance

**Problem: Site takes 5+ seconds to load**

Solutions:
1. Check **Analytics** → **Performance** in Netlify dashboard
2. Optimize images in public folder
3. Use Netlify's built-in image optimization
4. Check for large dependencies in `package.json`
5. Enable Gzip compression (usually enabled by default)

---

## Production Best Practices

### Security

1. **Never commit secrets:**
   - Don't add `.env.local` to Git
   - Use Netlify environment variables instead

2. **Enable branch protection:**
   - Require pull request reviews before merging
   - Automatic deployments only on main branch

3. **Use HTTPS everywhere:**
   - Netlify provides free SSL/TLS certificates
   - Automatic renewal with no action needed

4. **Set up notifications:**
   - Get alerts for failed deployments
   - Slack integration available

### Performance

1. **Enable asset optimization:**
   - Netlify automatically minifies CSS/JS
   - Optimizes and caches images

2. **Use Netlify Edge Functions:**
   - Add serverless logic without backend
   - Geographically distributed for speed

3. **Enable HTTP/2:**
   - Netlify uses HTTP/2 by default
   - No configuration needed

### Monitoring

1. **Set up Netlify Analytics:**
   - Monitor site traffic
   - Identify slow pages
   - View error logs

2. **Enable Slack notifications:**
   - Get alerts for deployments
   - Failed deployment notifications
   - Downtime alerts

3. **Regular backups:**
   - Export attendance data weekly
   - Keep Git repository up to date

---

## Redirects and Rules

### Add Redirects (Single Page App)

Create a `_redirects` file in the `public/` folder:
```
/*  /index.html  200
```

This ensures all routes are handled by React Router.

### Add Headers

Create a `_headers` file in the `public/` folder:
```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
```

---

## Rollback Previous Deployments

If something breaks:

1. Go to **Deployments** in Netlify dashboard
2. Find the previous working deployment
3. Click **...** menu → **Publish deploy**
4. Site immediately reverts to that version

---

## Monitoring and Logs

### Access Logs:

1. **Build Logs:**
   - Site settings → **Deploys** → Click a deployment
   - View detailed build output

2. **Function Logs:**
   - If using Edge Functions
   - Check real-time logs in dashboard

3. **Error Logs:**
   - Check site console (DevTools F12)
   - Check browser Network tab

---

## Cost Optimization

### Free Tier Includes:
- ✅ Automatic HTTPS
- ✅ Continuous deployment from Git
- ✅ Global CDN
- ✅ 300 minutes build/month
- ✅ Basic analytics

### Upgrade to Pro ($19/month) if needed:
- 3000 build minutes/month
- Advanced analytics
- Priority support
- Password protection for staging sites

### Estimate Costs:
- This application uses minimal bandwidth
- Free tier should be sufficient for 100+ daily users
- Consider Pro for larger deployments

---

## Continuous Integration/Deployment (CI/CD)

### Automatic Preview Deployments

Every pull request gets:
- Unique preview URL
- Automatic deployment
- Preview comment on PR
- Easy rollback

### Deployment Workflow:

```
Local Development
     ↓
Push to GitHub
     ↓
Pull Request (Preview Deploy)
     ↓
Code Review
     ↓
Merge to main
     ↓
Production Deploy
     ↓
Live Site Updated
```

---

## Troubleshooting Checklist

Before asking for support:

- [ ] Check build logs in Netlify dashboard
- [ ] Verify environment variables are set
- [ ] Ensure GitHub branch is up to date
- [ ] Clear browser cache (Ctrl+Shift+Del)
- [ ] Check DevTools console for errors (F12)
- [ ] Test with different browser
- [ ] Verify Google Apps Script deployment URL
- [ ] Check Google Sheets and Drive folder permissions
- [ ] Run `npm run build` locally and test

---

## Additional Resources

- [Netlify Documentation](https://docs.netlify.com)
- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## Next Steps

1. Deploy to Netlify using one of the methods above
2. Set environment variables
3. Test camera and attendance submission
4. Share the live URL with your team
5. Monitor the dashboard for issues

---

## Support

For Netlify-specific issues:
- Check [Netlify Support](https://support.netlify.com)
- Review [Netlify Status Page](https://status.netlify.com)
- Contact [Netlify Support](https://netlify.com/contact)

For application issues:
- Check the main SETUP.md guide
- Review error logs in browser DevTools
- Check Google Apps Script logs
