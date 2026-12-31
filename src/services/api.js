// FILE 2 OF 9: ONLINE DATA   (Tasks 19, 20)
// This address returns one random quote, like: { "id": 1, "quote": "...", "author": "..." }
const QUOTE_URL = 'https://dummyjson.com/quotes/random';

// STEP 1. Fetch QUOTE_URL and wait for the response.
// STEP 2. If response.ok is false, throw a new Error with a short message.
// STEP 3. Return the response as JSON.
export async function fetchQuote() {
  const response = await fetch(QUOTE_URL);
  if (!response.ok) throw new Error('Could not load the quote');
  return response.json();
}
