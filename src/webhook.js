const express = require('express');
const { createEvent } = require('./google-calendar');
require('dotenv').config();

const app = express();
app.use(express.json());

app.post('/api/vapi-appointment', async (req, res) => {
  try {
    const { date, time, duration, description, timezone } = req.body;
    
    if (!date || !time || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const event = await createEvent({
      date,
      time,
      duration: duration || process.env.DEFAULT_APPOINTMENT_DURATION,
      description,
      timezone: timezone || process.env.DEFAULT_TIMEZONE
    });

    res.json({ success: true, eventId: event.id });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = app;