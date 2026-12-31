# Lynxtour Bespoke itinerary preview

Node 22+ web service. Install with `npm install`, run tests with `node --test`, and start with `npm start`.
Tests inject a fake upstream and do not use OpenAI credits.

Set `OPENAI_API_KEY` in the web service environment. Use a dedicated project key with permission to create Responses. Never put it in the theme, browser, or repository. `OPENAI_MODEL` defaults to `gpt-6-luna`. Overrides must support Responses and reasoning effort `none`. The host provides `PORT` (default 3000).

The storefront posts JSON `{ "prompt": "..." }` to `/api/generate`. Keep the nine Traveler Details labels and order in sync with `buildPrompt()` in `sections/bespoke-travel.liquid`. Only the selected travel fields are sent to OpenAI. Success returns `{ "text": "..." }`. Non-2xx responses let the storefront continue with its manual review form. A healthy `GET /` confirms that the server is running, not that provider access is working.

The service accepts the production storefront origins, trusts one reverse proxy hop and caps output by trip length. It permits six requests per client in five minutes, 100 per hour overall, and four concurrent requests. Limits are per process and reset on restart. They are not a billing cap. Check proxy attribution and use shared limits if scaling to multiple instances.

After deployment, preview a short itinerary with synthetic details on the storefront. Check the number of days and the final **Why this fits you** section. Stop before submitting the contact form.
