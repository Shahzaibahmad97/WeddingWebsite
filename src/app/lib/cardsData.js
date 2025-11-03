/**
 * Cards Data Mapping
 *
 * This file now uses the centralized wedding.config.js file.
 * All event data is pulled from the configuration file to maintain a single source of truth.
 */

import weddingConfig, { formatDisplayDate, getCountdownEndDateTime } from '../../../wedding.config.js';

// Transform wedding config events into the format expected by the app
const cardsMapping = {};

Object.keys(weddingConfig.events).forEach((eventId) => {
  const event = weddingConfig.events[eventId];
  const { groom, bride } = weddingConfig.weddingInfo;

  // Calculate derived values from date and time
  const displayDate = formatDisplayDate(event.date);
  const endDateTime = getCountdownEndDateTime(event.date, event.time);

  cardsMapping[eventId] = {
    name: event.name,
    label: event.label,
    type: event.type,
    date: event.date,
    time: event.time,
    displayDate: displayDate,
    address: event.venue.address,
    venueName: event.venue.name,
    description: event.description,
    metaTitle: event.meta.title,
    metaDescription: event.meta.description,
    metaThumb: event.meta.image,
    googleLocation: event.venue.googleMapsLink,
    googleMapsEmbedUrl: event.venue.googleMapsEmbedUrl,
    googleMapsEmbed: event.venue.googleMapsEmbed,
    countdown: {
      ...event.countdown,
      endDateTime: endDateTime
    },
    dressCode: event.dressCode,

    // Add groom and bride info to each event
    groomName: groom.fullName,
    groomFirstName: groom.firstName,
    groomParents: groom.parentsNames || `${groom.fatherName} and ${groom.motherName}`,

    // Bride info (optional)
    brideName: bride.fullName,
    brideFirstName: bride.firstName,
    brideParents: bride.parentsNames,
    brideDescription: bride.description,
    showBrideName: bride.fullName !== null,

    // Wedding info
    familyName: weddingConfig.weddingInfo.family.lastName,
    city: weddingConfig.weddingInfo.location.city,
    timezone: weddingConfig.weddingInfo.location.timezone
  };
});

export default cardsMapping;

// Export helper functions
export const getEventById = (eventId) => {
  return cardsMapping[eventId] || null;
};

export const getAllEvents = () => {
  return Object.entries(cardsMapping).map(([id, event]) => ({
    id,
    ...event
  }));
};

// Export wedding config for components that need it
export { weddingConfig };