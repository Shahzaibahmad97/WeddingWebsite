# Wedding Invitation Website Template 💍

A beautiful, modern, and fully customizable wedding invitation website built with Next.js 14. Create stunning digital invitations for your special day in minutes!

![Next.js](https://img.shields.io/badge/Next.js-14.0.2-black)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- 🎨 **Beautiful Design** - Modern, elegant invitation cards with multiple themes
- ⚙️ **Single Config File** - All wedding details in one centralized configuration
- 📱 **Fully Responsive** - Perfect on desktop, tablet, and mobile devices
- 🎭 **Multiple Events** - Support for multiple events (Ceremony, Reception, Mehndi, Sangeet, etc.)
- 📅 **RSVP System** - Built-in RSVP with Google Sheets integration
- 🗺️ **Google Maps** - Embedded maps for all venues
- ⏰ **Countdown Timers** - Live countdown to your special day
- 📆 **Add to Calendar** - One-click calendar integration (Apple, Google, Outlook, iCal, Yahoo)
- ✈️ **Travel Info** - Nearest airport information for guests
- 🔒 **Privacy Options** - Optional bride name display
- 🎪 **Interactive Effects** - 3D card tilt, floating petals, smooth animations
- 📊 **SEO Optimized** - Social sharing with custom Open Graph images
- 🚀 **Easy Deployment** - Deploy to Vercel or GitHub Pages in minutes

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm installed
- A code editor (VS Code recommended)
- A Vercel account (for deployment) or GitHub account (for GitHub Pages)

### Installation

1. **Clone or Download the Repository**

```bash
git clone <your-repo-url>
cd WeddingWebsite
```

2. **Install Dependencies**

```bash
npm install
```

3. **Create Your Configuration File**

```bash
cp wedding.config.example.js wedding.config.js
```

4. **Configure Your Wedding Details**

Open `wedding.config.js` and update with your information:

```javascript
weddingInfo: {
  groom: {
    fullName: "Your Full Name",
    firstName: "YourName",
    fatherName: "Mr. Father Name",
    motherName: "Mrs. Mother Name",
    parentsNames: "Mr. and Mrs. Parent Names"
  },
  bride: {
    fullName: "Bride Full Name", // or null for privacy
    // ... other details
  },
  // ... continue with location, contact, events
}
```

5. **Run the Development Server**

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your website!

---

## 📝 Configuration Guide

All configuration is done through a single file: **`wedding.config.js`**

### 1. Wedding Information

```javascript
weddingInfo: {
  groom: {
    fullName: "John Michael Smith",
    firstName: "John",
    fatherName: "Mr. Robert Smith",
    motherName: "Mrs. Mary Smith",
    parentsNames: "Mr. and Mrs. Robert Smith"
  },

  bride: {
    fullName: "Emily Rose Johnson", // Set to null to hide
    firstName: "Emily",
    // ... other fields
  },

  location: {
    city: "San Francisco",
    country: "United States",
    timezone: "America/Los_Angeles", // IANA timezone

    nearestAirport: {
      name: "San Francisco International Airport",
      code: "SFO",
      // ... other details
    }
  },

  contact: {
    phone: "+1 (555) 123-4567",
    email: "wedding@example.com",
    whatsapp: "+1 555 123 4567"
  },

  rsvp: {
    enabled: true,
    method: 'form', // 'form', 'email', 'whatsapp', or 'external'
    deadline: "2025-12-20",
    googleSheetsUrl: null // For Google Sheets integration
  }
}
```

### 2. Events Configuration

Create as many events as you need with memorable IDs:

```javascript
events: {
  ceremony: {
    name: "wedding-ceremony",
    label: "Wedding Ceremony",
    type: "wedding",

    // Single source of truth for date/time
    date: "2025-06-15", // YYYY-MM-DD
    time: "04:00 PM",   // HH:MM AM/PM

    venue: {
      name: "Grace Cathedral",
      address: "Full address here",
      googleMapsLink: "https://maps.google.com/?q=...",
      googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=...",
      googleMapsEmbed: true
    },

    countdown: { enabled: true },
    dressCode: {
      enabled: true,
      code: "Formal",
      description: "Black tie optional"
    }
  },

  reception: {
    // Similar structure
  }
}
```

**Event URLs:**
- Event with ID `ceremony` → `/ceremony`
- Event with ID `reception` → `/reception`

### 3. Theme & Features

```javascript
theme: {
  primaryEvent: "ceremony", // Homepage redirects here
  floatingPetals: true,
  enable3DCards: false,
  footer: {
    copyrightYear: 2025,
    brandName: "EVENTFUL"
  }
},

features: {
  rsvp: true,           // RSVP form
  addToCalendar: true,  // Calendar button
  googleMaps: true,     // Embedded maps
  faq: true,            // FAQ section
  airportInfo: true,    // Airport info
  countdown: true       // Countdown timers
}
```

### 4. Privacy: Hide Bride Name

```javascript
bride: {
  fullName: null,  // Set to null to hide everywhere
  firstName: null,
  // ... other fields can be null
}
```

---

## 🗺️ Getting Google Maps Embed URL

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your venue
3. Click **Share** → **Embed a map**
4. Copy the URL from the `src` attribute in the iframe code
5. Paste it as `googleMapsEmbedUrl` in your event config

Example:
```html
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12..."></iframe>
                ↑ Copy this URL
```

---

## 📊 RSVP Google Sheets Integration

To automatically save RSVPs to Google Sheets:

1. **Create a Google Sheet** with these columns:
   - Timestamp, Name, Email, Phone, Number of Guests, Event, Event Date, Message

2. **Create Google Apps Script:**
   - In your Google Sheet: **Extensions** → **Apps Script**
   - Paste the code from `RSVP_GOOGLE_SHEETS_SETUP.md`
   - Deploy as web app with "Anyone" access

3. **Add URL to Config:**
```javascript
rsvp: {
  googleSheetsUrl: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
}
```

See detailed instructions in [RSVP_GOOGLE_SHEETS_SETUP.md](RSVP_GOOGLE_SHEETS_SETUP.md)

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push Your Code to GitHub** (without `wedding.config.js` - it's in .gitignore)

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Your Configuration**

   After deploying, you need to add your `wedding.config.js` file to Vercel:

   **Option A: Environment Variables (Not recommended for this project)**
   - This project needs the actual config file, not env variables

   **Option B: Upload via Vercel CLI** (Recommended)
   ```bash
   # Install Vercel CLI
   npm install -g vercel

   # Login to Vercel
   vercel login

   # Link your project
   vercel link

   # Upload your config file
   # Copy wedding.config.js to your project root on Vercel's server
   # Then redeploy
   vercel --prod
   ```

   **Option C: Manual Upload**
   - After first deployment, use Vercel dashboard to add the file
   - Or commit `wedding.config.js` to a private branch and deploy from there

4. **Your Site is Live!**
   - Visit `your-project.vercel.app`

### Deploy to GitHub Pages

1. **Update `next.config.js`**

Add to the existing config:

```javascript
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath: '/your-repo-name',  // Replace with your repo name
  assetPrefix: '/your-repo-name/'
}
```

2. **Build and Export**

```bash
npm run build
```

This creates an `out` folder with static files.

3. **Deploy to GitHub Pages**

**Option A: Manual**
```bash
# Install gh-pages
npm install -g gh-pages

# Deploy
gh-pages -d out
```

**Option B: GitHub Actions** (Automated)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

4. **Enable GitHub Pages**
   - Go to repository **Settings** → **Pages**
   - Set source to `gh-pages` branch
   - Your site will be at `https://username.github.io/repo-name`

---

## 🎨 Customization

### Card Styles

The website includes two card styles:
- **Walima Card** - For Walima, general wedding events
- **Reception Card** - For receptions

Cards are automatically selected based on event `type` and `name`.

### Adding Custom Fonts

Fonts are configured in `src/app/layout.js`:
- Great Vibes (cursive)
- Quicksand (sans-serif)
- Cinzel Decorative

### Changing Colors

Update colors in SCSS files:
- Walima: `src/app/components/Cards/Walima/walima.module.scss`
- Reception: `src/app/components/Cards/GroomReception/GroomReception.module.scss`

---

## 📁 Project Structure

```
WeddingWebsite/
├── wedding.config.js           # Your configuration (gitignored)
├── wedding.config.example.js   # Example configuration
├── public/                     # Static assets (images, OG images)
├── src/
│   ├── app/
│   │   ├── [event]/           # Dynamic event pages
│   │   ├── components/        # React components
│   │   │   ├── Cards/         # Event card components
│   │   │   ├── RSVP/          # RSVP form
│   │   │   ├── Hero/          # Hero section
│   │   │   └── ...
│   │   └── lib/               # Utilities and helpers
│   └── styles/                # Global styles
├── CONFIGURATION_GUIDE.md     # Detailed config guide
├── RSVP_GOOGLE_SHEETS_SETUP.md
└── README.md                  # This file
```

---

## 🛠️ Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🐛 Troubleshooting

### Build Errors

**Error: Cannot find module 'wedding.config.js'**
- Solution: Copy `wedding.config.example.js` to `wedding.config.js`

**Error: Invalid date format**
- Solution: Dates must be `YYYY-MM-DD`, times must be `HH:MM AM/PM`

### Countdown Shows Wrong Days

- Verify date format is `YYYY-MM-DD`
- Verify time format is `HH:MM AM/PM` (with space)
- Check that timezone in config matches your location

### Google Maps Not Showing

- Ensure `googleMapsEmbed: true` in venue config
- Verify `googleMapsEmbedUrl` is the full embed URL from Google Maps
- Check that `features.googleMaps: true`

### RSVP Not Saving to Google Sheets

- Verify Google Apps Script is deployed as "Web app"
- Check "Who has access" is set to "Anyone"
- Ensure `googleSheetsUrl` in config is correct
- See [RSVP_GOOGLE_SHEETS_SETUP.md](RSVP_GOOGLE_SHEETS_SETUP.md) for details

---

## 📖 Documentation

- [Configuration Guide](CONFIGURATION_GUIDE.md) - Detailed configuration options
- [RSVP Setup](RSVP_GOOGLE_SHEETS_SETUP.md) - Google Sheets integration
- [Recent Updates](RECENT_UPDATES.md) - Latest changes and improvements
- [Card Components Guide](CARD_COMPONENTS_GUIDE.md) - Card customization

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 💝 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - React framework
- [React](https://react.dev/) - UI library
- [SASS](https://sass-lang.com/) - CSS preprocessor
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [NextUI](https://nextui.org/) - UI components
- [Add to Calendar Button](https://github.com/add2cal/add-to-calendar-button) - Calendar integration

---

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the [Configuration Guide](CONFIGURATION_GUIDE.md)
3. Open an issue on GitHub

---

## ⭐ Show Your Support

If this project helped you create a beautiful wedding website, please give it a star! ⭐

---

**Made with ❤️ for your special day**
