# Vercel Deployment Guide

This guide explains how to deploy your wedding website to Vercel while keeping your personal configuration private.

## The Problem

Your `wedding.config.js` file is in `.gitignore` (to keep your data private), but Vercel needs it to build your site. This causes a build error: **"Cannot find module 'wedding.config.js'"**

## Solution Options

### Option 1: Use Vercel CLI (Recommended)

This is the easiest and most secure method.

#### Step 1: Initial Push to GitHub

```bash
# Push your code WITHOUT wedding.config.js (it's gitignored)
git add .
git commit -m "Initial wedding website"
git push origin main
```

#### Step 2: Deploy with Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from your local machine (includes wedding.config.js)
vercel --prod
```

The CLI will deploy from your local files, which includes your `wedding.config.js`! ✅

#### Step 3: Redeploy After Changes

Whenever you update your config:

```bash
# For production
vercel --prod

# For preview
vercel
```

---

### Option 2: Temporary Config for First Build

Use this if you want to deploy via Vercel's GitHub integration.

#### Step 1: Temporarily Commit Config

```bash
# Temporarily remove wedding.config.js from .gitignore
# Comment out the line in .gitignore:
# wedding.config.js  <- Add # in front

# Commit the config file
git add wedding.config.js
git commit -m "Add config for Vercel build"
git push origin main
```

#### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **New Project**
3. Import your GitHub repository
4. Click **Deploy**

✅ Your site will build successfully!

#### Step 3: Remove Config from Git (Optional)

To keep your data private in the future:

```bash
# Uncomment the line in .gitignore
# wedding.config.js

# Remove from git tracking (but keep local file)
git rm --cached wedding.config.js
git commit -m "Remove config from version control"
git push origin main
```

**Note:** The config file will remain in Vercel from the previous deployment.

#### Step 4: Update Config in Future

When you need to update your config:

**Option A:** Temporarily add it back to git (repeat Steps 1-3)

**Option B:** Use Vercel CLI for updates:
```bash
vercel --prod
```

---

### Option 3: Use a Private Repository

If your repository is **private**, you can commit your config file safely.

```bash
# Make sure your repo is private on GitHub

# Remove wedding.config.js from .gitignore
# (comment out the line)

# Commit the config
git add wedding.config.js
git commit -m "Add wedding config"
git push origin main
```

Then deploy normally through Vercel's GitHub integration.

**Pros:**
- No deployment hassles
- Config updates automatically trigger rebuilds

**Cons:**
- Repository must stay private
- Anyone with repo access can see your data

---

### Option 4: Environment Variables (Advanced)

Convert your config to environment variables in Vercel.

#### Step 1: Create a Config Loader

Create `wedding.config.loader.js`:

```javascript
// This file loads config from environment variables
const weddingConfig = {
  weddingInfo: {
    groom: {
      fullName: process.env.GROOM_NAME || "Groom Name",
      // ... map all fields to env vars
    }
  }
  // ... rest of config
};

export default weddingConfig;
```

#### Step 2: Update Imports

Change all imports from:
```javascript
import weddingConfig from './wedding.config.js';
```

To:
```javascript
import weddingConfig from './wedding.config.loader.js';
```

#### Step 3: Set Environment Variables in Vercel

In Vercel Dashboard:
1. Go to **Settings** → **Environment Variables**
2. Add each variable:
   - `GROOM_NAME` = "Your Name"
   - `BRIDE_NAME` = "Bride Name"
   - etc.

**Pros:**
- Keep config out of git entirely
- Easy to update in Vercel dashboard

**Cons:**
- Lots of environment variables to manage
- More complex setup

---

## Recommended Approach

### For Most Users: **Option 1 (Vercel CLI)**

- ✅ Keeps config private
- ✅ Simple deployment
- ✅ Easy updates
- ✅ No git hassles

### For Private Repos: **Option 3**

- ✅ Simplest workflow
- ✅ Automatic deploys on push

### For Public Repos with Privacy Concerns: **Option 2**

- ✅ One-time setup
- ⚠️ Requires manual updates

---

## Quick Command Reference

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy to production (from local files)
vercel --prod

# Deploy preview
vercel

# Check deployment status
vercel ls

# View logs
vercel logs <deployment-url>
```

---

## Troubleshooting

### Build still fails after adding config

**Check:**
1. Ensure `wedding.config.js` exists in your project root
2. Verify the file is valid JavaScript (no syntax errors)
3. Check that all required fields are present

**Test locally:**
```bash
npm run build
```

If it builds locally, it should build on Vercel.

### Can't install Vercel CLI

**Alternative:**
Use npx to run without installing:
```bash
npx vercel --prod
```

### Want to use both GitHub integration and keep config private

Use **Option 2** but create a separate private repo or branch for deployment:

```bash
# Create a deployment branch
git checkout -b deploy
git add -f wedding.config.js
git commit -m "Add config for deployment"
git push origin deploy

# Deploy the deploy branch on Vercel
# Then switch back to main
git checkout main
```

---

## Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel CLI Documentation](https://vercel.com/docs/cli)
- Check the main [README.md](README.md) for general deployment info

---

**Recommended:** Use Vercel CLI (Option 1) for the best balance of simplicity and privacy! 🚀
