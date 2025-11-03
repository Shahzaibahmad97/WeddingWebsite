# Quick Setup Guide

This guide will help you get your wedding website up and running in 5 minutes!

## Step 1: Clone & Install (2 minutes)

```bash
# Clone the repository
git clone <your-repo-url>
cd WeddingWebsite

# Install dependencies
npm install
```

## Step 2: Create Configuration (2 minutes)

```bash
# Copy the example config
cp wedding.config.example.js wedding.config.js
```

Now open `wedding.config.js` and update these essential fields:

### Required Fields:

1. **Groom Information**
   ```javascript
   groom: {
     fullName: "Your Full Name",
     firstName: "Your First Name",
     parentsNames: "Mr. and Mrs. Parent Names"
   }
   ```

2. **Bride Information** (or set to `null` for privacy)
   ```javascript
   bride: {
     fullName: "Bride Full Name" // or null
   }
   ```

3. **Event Date & Time**
   ```javascript
   events: {
     ceremony: {
       date: "2025-06-15",  // Your wedding date
       time: "04:00 PM",    // Your wedding time
     }
   }
   ```

4. **Venue Address**
   ```javascript
   venue: {
     name: "Venue Name",
     address: "Full Address"
   }
   ```

5. **Contact Info**
   ```javascript
   contact: {
     phone: "+1 234 567 8900",
     email: "your@email.com"
   }
   ```

## Step 3: Run Locally (1 minute)

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) - Your website is live locally! 🎉

---

## Optional: Add Google Maps

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your venue
3. Click **Share** → **Embed a map**
4. Copy the URL from the iframe's `src` attribute
5. Paste it as `googleMapsEmbedUrl` in your event

---

## Optional: Setup RSVP with Google Sheets

Follow instructions in [RSVP_GOOGLE_SHEETS_SETUP.md](RSVP_GOOGLE_SHEETS_SETUP.md)

---

## Deploy to Vercel (Easiest)

1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "My wedding website"
   git push origin main
   ```

2. Go to [vercel.com](https://vercel.com)

3. Click **New Project** → Import your GitHub repo

4. Click **Deploy**

5. Your site is live! 🚀

**Note:** You'll need to add your `wedding.config.js` file to Vercel after deployment (it's gitignored for privacy).

---

## Need Help?

- Check [README.md](README.md) for detailed instructions
- See [CONFIGURATION_GUIDE.md](CONFIGURATION_GUIDE.md) for all options
- Check [Troubleshooting section](README.md#-troubleshooting) for common issues

---

**That's it! Your wedding website is ready! 💍**
