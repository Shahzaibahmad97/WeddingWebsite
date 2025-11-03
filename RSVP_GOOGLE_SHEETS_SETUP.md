# Google Sheets RSVP Integration Setup Guide

This guide will help you set up Google Sheets to automatically collect RSVP submissions from your wedding website.

## Overview

When configured, RSVP form submissions will be automatically added as new rows in a Google Sheet, making it easy to track RSVPs and manage your guest list.

## Step-by-Step Setup

### 1. Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet (or use an existing one)
3. Name it something like "Wedding RSVPs"
4. In the first row, add these column headers:
   - `Timestamp`
   - `Name`
   - `Email`
   - `Phone`
   - `Number of Guests`
   - `Event`
   - `Event Date`
   - `Message`

### 2. Create the Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code in the editor
3. Copy and paste the following script:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Parse the incoming JSON data
    const data = JSON.parse(e.postData.contents);

    // Create a new row with the data
    const row = [
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.numberOfGuests || '',
      data.event || '',
      data.eventDate || '',
      data.message || ''
    ];

    // Append the row to the sheet
    sheet.appendRow(row);

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'RSVP recorded' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Test function
function doGet() {
  return ContentService
    .createTextOutput('RSVP webhook is working!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

4. Click **Save** (the disk icon)
5. Name your project (e.g., "Wedding RSVP Handler")

### 3. Deploy the Script as a Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon next to "Select type" and choose **Web app**
3. Configure the deployment:
   - **Description**: "Wedding RSVP Handler" (or any name)
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
4. Click **Deploy**
5. You may need to authorize the script:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** → **Go to [Project Name] (unsafe)**
   - Click **Allow**
6. **Copy the Web App URL** - it will look like:
   ```
   https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

### 4. Add the URL to Your Wedding Config

1. Open `wedding.config.js` in your project
2. Find the `rsvp` section
3. Paste your Web App URL into `googleSheetsUrl`:

```javascript
rsvp: {
  enabled: true,
  method: 'form',
  deadline: "2025-12-20",
  message: "Please confirm your attendance by December 20, 2025",
  googleSheetsUrl: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
}
```

4. Save the file

### 5. Test Your Setup

1. Build and run your wedding website:
   ```bash
   npm run build
   npm run dev
   ```

2. Navigate to an event page
3. Fill out and submit the RSVP form
4. Check your Google Sheet - you should see a new row with the submission data!

## Troubleshooting

### RSVP not appearing in Google Sheet

1. **Check the script deployment**:
   - Make sure "Who has access" is set to "Anyone"
   - Verify the URL is correct in `wedding.config.js`

2. **Check for errors**:
   - Open your browser's Developer Console (F12)
   - Look for any error messages when submitting the form

3. **Re-deploy the script**:
   - In Apps Script, click **Deploy** → **Manage deployments**
   - Click the pencil icon to edit
   - Create a new version
   - Copy the new URL and update `wedding.config.js`

### Script authorization issues

- If you get authorization errors, make sure you've completed step 3.5 above
- You may need to enable the Google Apps Script API in your Google Cloud Console

## Data Privacy

- The Google Sheet is private by default - only you can access it
- The script deployment is public (anyone can submit data to it)
- Make sure to keep your spreadsheet link private
- Consider adding password protection to your wedding website if needed

## Advanced Features

### Email Notifications

Add this to your script to get email notifications for each RSVP:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    const row = [
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.numberOfGuests || '',
      data.event || '',
      data.eventDate || '',
      data.message || ''
    ];

    sheet.appendRow(row);

    // Send email notification
    const subject = `New RSVP: ${data.name} for ${data.event}`;
    const body = `
New RSVP Received:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Number of Guests: ${data.numberOfGuests}
Event: ${data.event}
Date: ${data.eventDate}

Message:
${data.message}
    `;

    MailApp.sendEmail({
      to: 'your-email@example.com', // Change this to your email
      subject: subject,
      body: body
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Duplicate Prevention

To prevent duplicate RSVPs from the same email:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    // Check for duplicate email
    const emailColumn = 3; // Column C (Email)
    const lastRow = sheet.getLastRow();
    const emails = sheet.getRange(2, emailColumn, lastRow - 1, 1).getValues();

    for (let i = 0; i < emails.length; i++) {
      if (emails[i][0] === data.email) {
        // Update existing row instead of creating new one
        const rowNumber = i + 2; // +2 because array is 0-indexed and we skip header
        const row = [
          data.timestamp || new Date().toISOString(),
          data.name || '',
          data.email || '',
          data.phone || '',
          data.numberOfGuests || '',
          data.event || '',
          data.eventDate || '',
          data.message || ''
        ];
        sheet.getRange(rowNumber, 1, 1, row.length).setValues([row]);

        return ContentService
          .createTextOutput(JSON.stringify({ status: 'success', message: 'RSVP updated' }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }

    // No duplicate found, add new row
    const row = [
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.numberOfGuests || '',
      data.event || '',
      data.eventDate || '',
      data.message || ''
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'RSVP recorded' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## Support

For more information about Google Apps Script, visit:
- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [SpreadsheetApp Reference](https://developers.google.com/apps-script/reference/spreadsheet)
