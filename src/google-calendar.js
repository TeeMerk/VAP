const { google } = require('googleapis');

const calendar = google.calendar('v3');
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

oauth2Client.setCredentials({
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN
});

async function createEvent({ date, time, duration, description, timezone }) {
  const startDateTime = new Date(`${date}T${time}`);
  const endDateTime = new Date(startDateTime.getTime() + duration * 60000);

  const event = {
    summary: 'VAPI Appointment',
    description,
    start: {
      dateTime: startDateTime.toISOString(),
      timeZone: timezone
    },
    end: {
      dateTime: endDateTime.toISOString(),
      timeZone: timezone
    }
  };

  try {
    const response = await calendar.events.insert({
      auth: oauth2Client,
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      requestBody: event
    });

    return response.data;
  } catch (error) {
    console.error('Google Calendar API error:', error);
    throw new Error('Failed to create calendar event');
  }
}

module.exports = { createEvent };