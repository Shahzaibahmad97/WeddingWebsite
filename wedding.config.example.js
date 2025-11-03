/**
 * Wedding Website Configuration File (Example)
 *
 * This is an example configuration file for your wedding website.
 * Copy this file to 'wedding.config.js' and update with your details.
 *
 * Instructions:
 * 1. Copy this file: cp wedding.config.example.js wedding.config.js
 * 2. Update wedding.config.js with your wedding details
 * 3. Do NOT commit wedding.config.js to version control (already in .gitignore)
 */

const weddingConfig = {
  // ============================================
  // GENERAL WEDDING INFORMATION
  // ============================================
  weddingInfo: {
    // Groom Information (Required)
    groom: {
      fullName: "John Michael Smith",
      firstName: "John",
      fatherName: "Mr. Robert Smith",
      motherName: "Mrs. Mary Smith",
      parentsNames: "Mr. and Mrs. Robert Smith"
    },

    // Bride Information (Optional - set to null if you don't want to display)
    bride: {
      fullName: "Emily Rose Johnson", // Set to null to hide
      firstName: "Emily",
      fatherName: "Mr. David Johnson",
      motherName: "Mrs. Sarah Johnson",
      parentsNames: "Mr. and Mrs. David Johnson",
      description: null // Alternative text if you don't want to show name
    },

    // Family Information
    family: {
      lastName: "Smith",
      familyTitle: "The Smith Family"
    },

    // Location & Travel Information
    location: {
      city: "San Francisco",
      country: "United States",
      timezone: "America/Los_Angeles", // IANA timezone format

      // Nearest Airport for International Guests
      nearestAirport: {
        name: "San Francisco International Airport",
        code: "SFO",
        city: "San Francisco",
        googleMapsLink: "https://maps.google.com/?q=San+Francisco+Airport",
        distanceFromVenue: "Approximately 30 minutes from main venues",
        website: "https://www.flysfo.com"
      }
    },

    // Contact Information
    contact: {
      phone: "+1 (555) 123-4567",
      email: "wedding@example.com",
      whatsapp: "+1 555 123 4567" // Optional: WhatsApp number for RSVP
    },

    // RSVP Configuration
    rsvp: {
      enabled: true,
      // Methods: 'form', 'email', 'whatsapp', or 'external'
      method: 'form',
      externalLink: null, // If using external form, provide link here
      deadline: "2025-12-20", // RSVP deadline date
      message: "Please confirm your attendance by December 20, 2025",

      // Google Sheets Integration (Optional)
      // To enable: Create a Google Apps Script web app and paste the URL below
      // Instructions in RSVP_GOOGLE_SHEETS_SETUP.md
      googleSheetsUrl: null // e.g., "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
    }
  },

  // ============================================
  // EVENTS CONFIGURATION
  // ============================================
  // Each event should have a unique ID (used in URL: /[eventId])
  // Use memorable, URL-friendly IDs like 'reception', 'ceremony', 'rehearsal', etc.
  events: {
    // Event 1: Wedding Ceremony
    ceremony: {
      name: "wedding-ceremony",
      label: "Wedding Ceremony",
      type: "wedding",

      // Date and time are the single source of truth
      date: "2025-06-15", // Format: YYYY-MM-DD
      time: "04:00 PM",   // Format: HH:MM AM/PM

      venue: {
        name: "Grace Cathedral",
        address: "1100 California St, San Francisco, CA 94108",
        googleMapsLink: "https://maps.google.com/?q=Grace+Cathedral+San+Francisco",
        googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjgiVw!5e0!3m2!1sen!2sus!4v1234567890",
        googleMapsEmbed: true
      },

      description: "You are invited to celebrate the wedding ceremony",

      meta: {
        title: "Wedding Ceremony Invitation",
        description: "Join us for our wedding ceremony",
        image: "og-wedding.png" // Image in /public folder
      },

      countdown: {
        enabled: true
      },

      dressCode: {
        enabled: true,
        code: "Formal",
        description: "Black tie optional"
      }
    },

    // Event 2: Wedding Reception
    reception: {
      name: "wedding-reception",
      label: "Wedding Reception",
      type: "reception",

      date: "2025-06-15",
      time: "07:00 PM",

      venue: {
        name: "The Fairmont Hotel",
        address: "950 Mason St, San Francisco, CA 94108",
        googleMapsLink: "https://maps.google.com/?q=Fairmont+Hotel+San+Francisco",
        googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjgiVw!5e0!3m2!1sen!2sus!4v1234567890",
        googleMapsEmbed: true
      },

      description: "Join us for dinner and dancing to celebrate",

      meta: {
        title: "Wedding Reception Invitation",
        description: "Celebrate with us at the reception",
        image: "og-reception.png"
      },

      countdown: {
        enabled: true
      },

      dressCode: {
        enabled: true,
        code: "Formal",
        description: "Black tie optional"
      }
    }

    // Add more events as needed:
    // - rehearsal: Rehearsal dinner
    // - brunch: Day-after brunch
    // - mehendi: Mehendi ceremony (for South Asian weddings)
    // - sangeet: Sangeet night (for South Asian weddings)
    // - haldi: Haldi ceremony (for South Asian weddings)
  },

  // ============================================
  // WEBSITE CUSTOMIZATION
  // ============================================
  theme: {
    // Primary event (used for homepage redirect)
    // This should match the ID of your first/main event
    primaryEvent: "ceremony",

    // Visual effects
    floatingPetals: true, // Enable/disable floating petals animation
    enable3DCards: false, // Enable/disable 3D card flip effect (can be toggled on website)

    // Footer
    footer: {
      copyrightYear: 2025,
      brandName: "EVENTFUL",
      showSocialLinks: false // Future feature
    }
  },

  // ============================================
  // FEATURE FLAGS
  // ============================================
  features: {
    rsvp: true,           // Enable RSVP functionality
    addToCalendar: true,  // Enable "Add to Calendar" button
    googleMaps: true,     // Enable embedded Google Maps
    faq: true,            // Enable FAQ section
    airportInfo: true,    // Show nearest airport information
    countdown: true       // Enable countdown timers
  }
};

// Export the configuration
export default weddingConfig;

// Helper function to get event by ID
export const getEventById = (eventId) => {
  return weddingConfig.events[eventId] || null;
};

// Helper function to get all events
export const getAllEvents = () => {
  return Object.entries(weddingConfig.events).map(([id, event]) => ({
    id,
    ...event
  }));
};

// Helper function to check if bride name should be shown
export const shouldShowBrideName = () => {
  return weddingConfig.weddingInfo.bride.fullName !== null;
};

// Helper function to format display date from YYYY-MM-DD
export const formatDisplayDate = (dateStr) => {
  if (!dateStr) return null;
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
};

// Helper function to convert time from "HH:MM AM/PM" to "HH:mm:ss" 24-hour format
export const convertTo24Hour = (timeStr) => {
  if (!timeStr) return '00:00:00';
  const match = timeStr.trim().match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return '00:00:00';

  let hours = parseInt(match[1]);
  const minutes = match[2];
  const period = match[3].toUpperCase();

  if (period === 'PM' && hours !== 12) {
    hours += 12;
  } else if (period === 'AM' && hours === 12) {
    hours = 0;
  }

  return `${hours.toString().padStart(2, '0')}:${minutes}:00`;
};

// Helper function to get countdown end date time
export const getCountdownEndDateTime = (dateStr, timeStr) => {
  if (!dateStr || !timeStr) return null;
  const time24 = convertTo24Hour(timeStr);
  return `${dateStr} ${time24}`;
};
