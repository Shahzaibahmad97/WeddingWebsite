# Deployment Quick Reference Card

## 🚨 The Config File Issue

Your `wedding.config.js` is **gitignored** for privacy, but Vercel needs it to build.

---

## ✅ Solution: Use Vercel CLI (3 Commands)

```bash
npm install -g vercel    # Install once
vercel login             # Login once
vercel --prod            # Deploy (includes config)
```

**That's it!** Your site is live with your personal config. ✨

---

## 🔄 To Update Your Site

```bash
# Make changes to your wedding.config.js
# Then redeploy:
vercel --prod
```

---

## 🤔 Why This Works

The Vercel CLI deploys from your **local files**, which includes your `wedding.config.js` file. It bypasses GitHub entirely, so your config stays private.

---

## 📱 Alternative Methods

### Option A: Private Repo
If your repo is **private** on GitHub:
1. Remove `wedding.config.js` from `.gitignore`
2. Commit and push the config
3. Deploy via Vercel's GitHub integration

### Option B: Temporary Commit
For public repos:
1. Temporarily comment out `wedding.config.js` in `.gitignore`
2. Commit and push
3. Deploy on Vercel
4. Remove from git tracking
5. See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for details

---

## 🛟 Need Detailed Help?

See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for complete guide with 4 different solutions.

---

## 🏃‍♂️ TL;DR

```bash
# Best solution (keeps config private):
vercel --prod
```

Done! 🎉
