# Card Components Guide

## Overview

The wedding website uses card components to display event invitations. These cards have been partially refactored to use the centralized configuration system.

## Card Components Status

### ✅ Walima Card (Generic - Recommended)
**Location:** `src/app/components/Cards/Walima/Walima.js`

**Status:** Fully refactored to use `wedding.config.js`

**Features:**
- Reads all data from `cardDetails` prop or falls back to `wedding.config.js`
- Supports optional bride name (hides if set to null)
- Dynamic dates, times, and venue information
- Configurable countdown timer
- Generic names (no hardcoded SVG animations)

**Usage:**
This card is automatically used for events with `name: "walima"` or as the default card.

```javascript
// In wedding.config.js
events: {
  "event-id": {
    name: "walima", // Uses Walima card
    // ... rest of config
  }
}
```

**Displays:**
- Event label (Walima, Wedding, Reception, etc.)
- Groom's parents names
- Groom's full name
- Bride's name (if not hidden)
- Date, time, and venue
- Countdown timer (if enabled)
- Interactive details modal

---

## How Cards Are Selected

In `CardContainer.js`:

The `cardName` comes from the event configuration:

```javascript
// In wedding.config.js
events: {
  "event-id": {
    name: "walima", // This becomes cardName
  }
}
```

---

## Recommendations for Public Use

### Option 1: Use Only Walima Card (Recommended for Generic Use)
The Walima card is now fully generic and works for any event type.

**To use for all events:**
1. Set all events to use `name: "walima"` in `wedding.config.js`
2. The card will display the correct `label` (Wedding, Reception, etc.)
3. No hardcoded names - everything comes from config

```javascript
events: {
  wedding: {
    name: "walima", // Uses generic Walima card
    label: "Wedding Ceremony", // Shows this label
    // ...
  },
  reception: {
    name: "walima", // Uses generic Walima card
    label: "Wedding Reception", // Shows this label
    // ...
  }
}
```

---

## For New Users

**If you're using this template for the first time:**

1. **Use the Walima card for all events** - it's fully configurable
2. Set `name: "walima"` for all events in `wedding.config.js`
3. Use different `label` values to distinguish events
4. Everything else comes from your config file

**Example:**
```javascript
events: {
  ceremony: {
    name: "walima", // Generic card
    label: "Wedding Ceremony",
    date: "2025-06-15",
    // ... your details
  },
  reception: {
    name: "walima", // Same generic card
    label: "Evening Reception",
    date: "2025-06-15",
    // ... your details
  }
}
```

Both events will use the same generic, beautiful card design with your custom information!

---

## Future Improvements

- [ ] Create more generic card templates with different designs
- [ ] Add theme/color customization per card
- [ ] Create card preview tool
- [ ] Add more card layouts (minimal, classic, modern, etc.)
- [ ] Build SVG text generator for custom animated names
- [ ] Create card builder UI

---

**Note:** The Walima card is production-ready and fully generic. The other cards are kept for backward compatibility and as design templates. For new weddings, we recommend using the Walima card exclusively.
