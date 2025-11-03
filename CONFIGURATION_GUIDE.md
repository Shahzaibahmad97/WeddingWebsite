# Wedding Website Configuration Guide

Welcome! This guide will help you customize this wedding website for your own event.

## Quick Start

The entire website is now configured through a single file: **`wedding.config.js`** in the root directory.

### 5-Minute Setup

1. Open `wedding.config.js`
2. Update the groom and bride information
3. Configure your events (dates, venues, times)
4. Update contact information
5. Deploy!

---

## Configuration File Structure

### 1. Wedding Information

```javascript
weddingInfo: {
  groom: {
    fullName: "Your Full Name",
    firstName: "FirstName",
    fatherName: "Mr. Father Name",
    motherName: "Mrs. Mother Name",
    parentsNames: "Mr. and Mrs. Parent Names"
  },

  bride: {
    fullName: "Bride Full Name", // Set to null to hide
    firstName: "FirstName",
    fatherName: "Mr. Father Name",
    motherName: "Mrs. Mother Name",
    parentsNames: "Mr. and Mrs. Parent Names",
    description: null // Alternative text if name is hidden
  },

  family: {
    lastName: "YourLastName",
    familyTitle: "The YourLastName Family"
  },

  location: {
    city: "Your City",
    country: "Your Country",
    timezone: "Your/Timezone", // e.g., "Asia/Karachi", "America/New_York"

    nearestAirport: {
      name: "Airport Name",
      code: "XXX", // 3-letter airport code
      city: "Airport City",
      googleMapsLink: "https://maps.google.com/...",
      distanceFromVenue: "Approximately X km from venues",
      website: "https://airport-website.com"
    }
  },

  contact: {
    phone: "+1 234 567 8900",
    email: "contact@example.com",
    whatsapp: "+1 234 567 8900" // For WhatsApp RSVP
  },

  rsvp: {
    enabled: true,
    method: 'form', // Options: 'form', 'email', 'whatsapp', 'external'
    externalLink: null, // For Google Forms or other external forms
    deadline: "2025-12-20",
    message: "Please confirm your attendance by [date]"
  }
}
```

---

### 2. Event Configuration

Each event needs a unique ID (used in the URL). Configure as many events as you need:

```javascript
events: {
  "unique-id-1": {
    name: "event-name", // Internal name
    label: "Event Display Name", // Shows on website
    type: "wedding", // wedding, walima, mehndi, baraat, reception, etc.

    // Date and Time (single source of truth)
    date: "2025-12-28", // YYYY-MM-DD format
    time: "02:00 PM",   // HH:MM AM/PM format
    // Note: displayDate and countdown endDateTime are automatically calculated

    venue: {
      name: "Venue Name",
      address: "Full Address",
      googleMapsLink: "https://maps.app.goo.gl/...",
      googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=...", // Get from Google Maps embed code
      googleMapsEmbed: true // Show embedded map on page
    },

    description: "Invitation description text",

    meta: {
      title: "Event Title for SEO",
      description: "Event description for social sharing",
      image: "og-image.png" // Image in /public folder
    },

    countdown: {
      enabled: true
      // endDateTime is automatically calculated from date + time
    },

    dressCode: {
      enabled: false,
      code: "Formal",
      description: "Traditional or formal attire"
    }
  },

  "unique-id-2": {
    // Another event configuration...
  }
}
```

**Event URLs:**
- Use memorable, URL-friendly IDs (e.g., `reception`, `walima`, `mehndi`)
- Event with ID `reception` will be accessible at: `/reception`
- Event with ID `walima` will be at: `/walima`
- Event with ID `mehndi-night` will be at: `/mehndi-night`

---

### 3. Theme & Features

```javascript
theme: {
  primaryEvent: "reception", // Homepage redirects to this event (use event ID)
  floatingPetals: true, // Enable/disable petal animations
  enable3DCards: false, // Enable/disable 3D card tilt effects (can be toggled on website)
  footer: {
    copyrightYear: 2025,
    brandName: "EVENTFUL",
    showSocialLinks: false
  }
},

features: {
  rsvp: true, // Enable RSVP functionality
  addToCalendar: true, // "Add to Calendar" button
  googleMaps: true, // Embedded maps
  faq: true, // FAQ section
  airportInfo: true, // Airport information for travelers
  countdown: true // Countdown timers
}
```

---

## Making Bride Name Optional

To hide the bride's name throughout the website:

```javascript
bride: {
  fullName: null, // Set to null
  firstName: null,
  // ... other fields can be null
  description: "the beloved daughter of Mr. and Mrs. [Family Name]" // Optional alternative
}
```

When set to `null`, the bride's name will be hidden from:
- Hero section
- Event cards
- Meta descriptions
- All public-facing text

---

## RSVP Configuration Options

### Option 1: Built-in Form (Recommended)
```javascript
rsvp: {
  enabled: true,
  method: 'form',
  deadline: "2025-12-20",
  message: "Please confirm your attendance"
}
```

### Option 2: WhatsApp RSVP
```javascript
rsvp: {
  enabled: true,
  method: 'whatsapp',
  // ... other fields
}
contact: {
  whatsapp: "+1 234 567 8900"
}
```
Guests RSVP via WhatsApp message.

### Option 3: Email RSVP
```javascript
rsvp: {
  enabled: true,
  method: 'email',
  // ... other fields
}
```
Opens email client with pre-filled RSVP template.

### Option 4: External Form (Google Forms, Typeform, etc.)
```javascript
rsvp: {
  enabled: true,
  method: 'external',
  externalLink: "https://forms.google.com/your-form",
  // ... other fields
}
```

---

## Airport Information

Perfect for destination weddings or international guests:

```javascript
location: {
  nearestAirport: {
    name: "Allama Iqbal International Airport",
    code: "LHE",
    city: "Lahore",
    googleMapsLink: "https://maps.app.goo.gl/...",
    distanceFromVenue: "Approximately 15-20 km from main venues",
    website: "https://www.airport.com.pk"
  }
}
```

The airport section will automatically display:
- Airport name and code
- Distance to venue
- Google Maps link
- Travel tips for international guests

To disable: Set `features.airportInfo: false`

---

## Adding Multiple Events

You can have as many events as you need:

```javascript
events: {
  mehndi: { /* Mehndi configuration */ },
  baraat: { /* Baraat configuration */ },
  walima: { /* Walima configuration */ },
  reception: { /* Reception configuration */ }
}
```

Each event gets its own unique URL and invitation page!

---

## Common Customization Scenarios

### Scenario 1: Single Event Wedding
```javascript
theme: {
  primaryEvent: "wedding"
},
events: {
  wedding: { /* Your single event */ }
}
```

### Scenario 2: Multi-Day Celebration
```javascript
events: {
  day1: { date: "2025-12-27", label: "Wedding Ceremony" },
  day2: { date: "2025-12-28", label: "Reception" },
  day3: { date: "2025-12-29", label: "Farewell Brunch" }
}
```

### Scenario 3: Privacy-Focused (No Bride Name)
```javascript
bride: {
  fullName: null,
  firstName: null,
  fatherName: null,
  motherName: null,
  parentsNames: null,
  description: null
}
```

### Scenario 4: International Wedding
```javascript
location: {
  city: "Bali",
  country: "Indonesia",
  timezone: "Asia/Makassar",
  nearestAirport: {
    name: "Ngurah Rai International Airport",
    code: "DPS",
    // ... other details
  }
},
features: {
  airportInfo: true // Show airport section
}
```

---

## File Structure

```
WeddingWebsite/
├── wedding.config.js          ← YOUR MAIN CONFIG FILE
├── src/
│   ├── app/
│   │   ├── lib/
│   │   │   └── cardsData.js   ← Auto-reads from config
│   │   ├── components/
│   │   │   ├── hero/          ← Generic hero section
│   │   │   ├── AirportInfo/   ← Airport component
│   │   │   ├── RSVP/          ← RSVP form
│   │   │   └── Footer/        ← Configurable footer
│   │   └── [event]/
│   │       └── page.js        ← Dynamic event pages
```

---

## Important Notes

### Data Flow
1. User edits `wedding.config.js`
2. `cardsData.js` reads and transforms config
3. All components read from `cardsData.js`
4. Changes propagate automatically!

---

## Deployment Checklist

Before deploying:

- [ ] Update all personal information in `wedding.config.js`
- [ ] Set correct dates and times
- [ ] Add Google Maps links for all venues
- [ ] Configure RSVP method
- [ ] Update contact information
- [ ] Set correct airport information (if applicable)
- [ ] Upload custom Open Graph images to `/public` folder
- [ ] Test all event URLs
- [ ] Update `metadataBase` URL in `src/app/[event]/page.js`
- [ ] Test RSVP form/method
- [ ] Verify all dates are consistent

---

## Need Help?

1. Check that all dates are in correct format (YYYY-MM-DD)
2. Ensure all required fields are filled
3. Verify Google Maps links are valid
4. Test on mobile devices
5. Check console for any errors

---

## Example: Complete Configuration

See `wedding.config.js` for a fully working example with all features demonstrated.

---

**Made with ❤️ for your special day!**
