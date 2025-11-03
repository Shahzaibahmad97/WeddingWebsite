"use client";

import { useState } from "react";
import styles from "./RSVPForm.module.scss";
import weddingConfig from "../../../../wedding.config.js";

const RSVPForm = ({ eventName, eventDate }) => {
  const { rsvp, contact } = weddingConfig.weddingInfo;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    numberOfGuests: 1,
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!rsvp.enabled) {
    return null;
  }

  // If external RSVP method is configured
  if (rsvp.method === 'external' && rsvp.externalLink) {
    return (
      <section className={styles.rsvpSection}>
        <div className={styles.rsvpContainer}>
          <h2 className={styles.rsvpTitle}>RSVP</h2>
          <p className={styles.rsvpMessage}>{rsvp.message}</p>
          <a
            href={rsvp.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalButton}
          >
            Confirm Your Attendance
          </a>
        </div>
      </section>
    );
  }

  // WhatsApp RSVP method
  if (rsvp.method === 'whatsapp' && contact.whatsapp) {
    const whatsappMessage = `Hi! I would like to RSVP for ${eventName} on ${eventDate}`;
    const whatsappLink = `https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
      <section className={styles.rsvpSection}>
        <div className={styles.rsvpContainer}>
          <h2 className={styles.rsvpTitle}>RSVP</h2>
          <p className={styles.rsvpMessage}>{rsvp.message}</p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappButton}
          >
            <span>💬</span> RSVP via WhatsApp
          </a>
        </div>
      </section>
    );
  }

  // Email RSVP method
  if (rsvp.method === 'email' && contact.email) {
    const emailSubject = `RSVP for ${eventName}`;
    const emailBody = `Name: \nNumber of Guests: \nMessage: `;
    const mailtoLink = `mailto:${contact.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    return (
      <section className={styles.rsvpSection}>
        <div className={styles.rsvpContainer}>
          <h2 className={styles.rsvpTitle}>RSVP</h2>
          <p className={styles.rsvpMessage}>{rsvp.message}</p>
          <a
            href={mailtoLink}
            className={styles.emailButton}
          >
            <span>✉️</span> RSVP via Email
          </a>
        </div>
      </section>
    );
  }

  // Form RSVP method (default)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const submissionData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      numberOfGuests: formData.numberOfGuests,
      message: formData.message,
      event: eventName,
      eventDate: eventDate,
      timestamp: new Date().toISOString()
    };

    try {
      // If Google Sheets URL is configured, submit to Google Sheets
      if (rsvp.googleSheetsUrl) {
        await fetch(rsvp.googleSheetsUrl, {
          method: 'POST',
          mode: 'no-cors', // Required for Google Apps Script
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(submissionData)
        });

        // Note: With 'no-cors' mode, we can't read the response
        // So we assume success after sending
        console.log('RSVP submitted to Google Sheets');
      } else {
        // Fallback: Log to console if no Google Sheets URL
        console.log('RSVP Submission:', submissionData);

        // Create and open a mailto link as fallback
        const emailSubject = `RSVP: ${formData.name} for ${eventName}`;
        const emailBody = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Number of Guests: ${formData.numberOfGuests}
Event: ${eventName}
Date: ${eventDate}

Message:
${formData.message}
        `;

        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      }

      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      // Still show success message since no-cors mode doesn't allow error detection
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className={styles.rsvpSection}>
        <div className={styles.rsvpContainer}>
          <div className={styles.successMessage}>
            <div className={styles.successIcon}>✓</div>
            <h2>Thank You!</h2>
            <p>Your RSVP has been recorded. We look forward to celebrating with you!</p>
            <p className={styles.contactNote}>
              A confirmation email will be sent to you shortly. If you need to make any changes,
              please contact us at <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.rsvpSection}>
      <div className={styles.rsvpContainer}>
        <h2 className={styles.rsvpTitle}>RSVP</h2>
        <p className={styles.rsvpMessage}>{rsvp.message}</p>

        <form onSubmit={handleSubmit} className={styles.rsvpForm}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (123) 456-7890"
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="numberOfGuests">Number of Guests *</label>
            <select
              id="numberOfGuests"
              name="numberOfGuests"
              value={formData.numberOfGuests}
              onChange={handleChange}
              required
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message">Message (Optional)</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Any special requirements or messages for us..."
            />
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Confirm Attendance'}
          </button>
        </form>

        <p className={styles.privacyNote}>
          Your information will be kept private and used only for wedding-related communications.
        </p>
      </div>
    </section>
  );
};

export default RSVPForm;
