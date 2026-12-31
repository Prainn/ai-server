import 'dotenv/config';
import { createApp } from './app.js';

const port = process.env.PORT || 3000;
const apiKey = process.env.OPENAI_API_KEY?.trim();
if (!apiKey) console.warn('OPENAI_API_KEY is missing. Itinerary previews are disabled.');

createApp({ apiKey, model: process.env.OPENAI_MODEL?.trim() || undefined })
  .listen(port, () => console.log(`Server running on port ${port}`));
