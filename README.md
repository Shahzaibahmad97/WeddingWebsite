# Wedding Invitation Website Template

A beautiful, modern, and fully customizable wedding invitation website built with Next.js 14. Create stunning digital invitations for your special day in minutes!

## Features

- **Fully Configurable** - Single configuration file for all wedding details
- **RSVP System** - Built-in RSVP with multiple methods (form, WhatsApp, email, external)
- **Airport Information** - Help international guests with nearest airport details
- **Multiple Events** - Support for multiple events (Mehndi, Baraat, Walima, Reception, etc.)
- **Privacy First** - Optional bride name display for privacy
- **Responsive Design** - Beautiful on all devices
- **Interactive Elements** - 3D card effects, floating petals, countdown timers
- **Add to Calendar** - One-click calendar integration
- **Google Maps Integration** - Embedded maps for all venues
- **FAQ Section** - Answer common guest questions
- **SEO Optimized** - Social sharing with custom Open Graph images

## Quick Start

### 1. Installation

```bash
# Install dependencies
npm install
```

### 2. Configure Your Wedding

Open `wedding.config.js` and update:

```javascript
weddingInfo: {
  groom: {
    fullName: "Your Full Name",
    firstName: "YourName",
    // ...
  },
  bride: {
    fullName: "Bride Full Name", // or null for privacy
    // ...
  },
  // ... continue configuration
}
```

### 3. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000` (redirects to primary event)

### 4. Deploy

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

Or manually:
```bash
npm run build
npm start
```

## Configuration Guide

Everything is configured in **`wedding.config.js`**. See [CONFIGURATION_GUIDE.md](CONFIGURATION_GUIDE.md) for detailed instructions.

### Basic Structure

```javascript
{
  weddingInfo: {
    groom: { /* Groom details */ },
    bride: { /* Bride details - can be null */ },
    family: { /* Family information */ },
    location: {
      /* City, timezone, airport info */
      nearestAirport: { /* For international guests */ }
    },
    contact: { /* Phone, email, WhatsApp */ },
    rsvp: { /* RSVP configuration */ }
  },
  events: {
    "event-id": { /* Event configuration */ }
    // Add as many events as needed
  },
  theme: { /* Visual customization */ },
  features: { /* Enable/disable features */ }
}
```

## RSVP Options

Choose your preferred RSVP method:

### Built-in Form
```javascript
rsvp: { method: 'form' }
```

### WhatsApp
```javascript
rsvp: { method: 'whatsapp' }
```

### Email
```javascript
rsvp: { method: 'email' }
```

### External (Google Forms, etc.)
```javascript
rsvp: {
  method: 'external',
  externalLink: 'https://forms.google.com/...'
}
```

## Privacy Features

Hide bride's name throughout the site:

```javascript
bride: {
  fullName: null,
  firstName: null,
  // All bride fields set to null
}
```

## Multiple Events

Configure as many events as you need:

```javascript
events: {
  mehndi: { date: "2025-12-26", label: "Mehndi Night" },
  wedding: { date: "2025-12-27", label: "Wedding Ceremony" },
  walima: { date: "2025-12-28", label: "Walima Reception" }
}
```

Access via:
- `/mehndi`
- `/wedding`
- `/walima`

## Airport Information

Perfect for destination weddings:

```javascript
nearestAirport: {
  name: "Airport Name",
  code: "XXX",
  googleMapsLink: "https://...",
  distanceFromVenue: "15 km from venue"
}
```

Toggle with `features.airportInfo: true/false`

## Customization

### Feature Flags
```javascript
features: {
  rsvp: true,           // RSVP functionality
  addToCalendar: true,  // Calendar button
  googleMaps: true,     // Embedded maps
  faq: true,            // FAQ section
  airportInfo: true,    // Airport details
  countdown: true       // Countdown timers
}
```

### Theme
```javascript
theme: {
  primaryEvent: "wedding",  // Default event
  floatingPetals: true,     // Petal animation
  enable3DCards: true,      // 3D effects
  footer: {
    copyrightYear: 2025,
    brandName: "Your Brand"
  }
}
```

## File Structure

```
WeddingWebsite/
├── wedding.config.js          # Main configuration
├── CONFIGURATION_GUIDE.md     # Detailed setup guide
├── MIGRATION_SUMMARY.md       # Change log
├── src/
│   ├── app/
│   │   ├── [event]/           # Dynamic event pages
│   │   ├── components/
│   │   │   ├── AirportInfo/   # Airport component
│   │   │   ├── RSVP/          # RSVP form
│   │   │   ├── hero/          # Hero section
│   │   │   ├── Footer/        # Footer
│   │   │   └── ...
│   │   └── lib/
│   │       └── cardsData.js   # Config transformer
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: SCSS Modules + Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: NextUI
- **Fonts**: Google Fonts (Cinzel, Quicksand, Great Vibes)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Documentation

- **[CONFIGURATION_GUIDE.md](CONFIGURATION_GUIDE.md)** - Complete configuration reference
- **[MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md)** - What changed and why
- **wedding.config.js** - Inline documentation with examples

## Development

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import on Vercel
3. Deploy!

### Netlify
1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `.next`

### Other Hosts
Build and deploy the `.next` folder.

## Environment Variables

Currently not required. For future backend integration:

```env
# .env.local
NEXT_PUBLIC_API_URL=your-api-url
EMAIL_SERVICE_API_KEY=your-key
```

## Customization Tips

1. **Open Graph Images**: Place in `/public` folder
2. **Custom Fonts**: Add to `/src/app/components/fonts/`
3. **Custom Colors**: Edit SCSS files or add to config
4. **Custom Animations**: Modify Framer Motion settings

## Known Limitations

- Card components have hardcoded SVG names (templates provided)
- RSVP form uses mailto fallback (consider backend for production)
- Timezone must be manually configured

## Roadmap

- [ ] Admin dashboard for RSVP management
- [ ] Backend API for RSVP storage
- [ ] Theme color customization in config
- [ ] Multi-language support
- [ ] Email notification system
- [ ] Guest list management
- [ ] Analytics dashboard

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

- Check [CONFIGURATION_GUIDE.md](CONFIGURATION_GUIDE.md) for setup help
- Review [MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md) for recent changes
- Open an issue for bugs or questions

## License

MIT License - feel free to use for personal or commercial projects.

## Credits

Built with love for celebrating love.

---

**Make your special day even more special with a beautiful digital invitation!**

⭐ Star this repo if you find it helpful!
