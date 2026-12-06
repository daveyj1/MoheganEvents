// This file runs in plain Node, so tell TypeScript to use Node's types (fs, etc.).
/// <reference types="node" />

// Builds descriptions.json: the description text for every event in events.json.
//
// The events API doesn't include descriptions, so this loads each event's web page
// once, pulls out the description, and saves them all to a file the app can read.
// That way the app never needs the internet to show a description.
//
// Run it again whenever events.json is updated:
//   npm run descriptions

import { readFileSync, writeFileSync } from 'node:fs';
import { extractDescription } from '../src/utils/extractDescription.ts';

const SITE_URL = 'https://mohegansun.com';
const DELAY_MS = 300; // pause between requests so we don't hammer the website

type EventSummary = { id: string; title: string; path: string };

const { events } = JSON.parse(readFileSync('events.json', 'utf8')) as { events: EventSummary[] };

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Loads one page. Tries a second time if the first attempt fails.
async function loadPage(path: string): Promise<string | null> {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(SITE_URL + path);
      if (response.ok) return await response.text();
    } catch {
      // network error: fall through and retry
    }
    await sleep(1000);
  }
  return null;
}

// { "<event id>": "description text" or null }
const descriptions: Record<string, string | null> = {};
let found = 0;
let failed = 0;

for (const [index, event] of events.entries()) {
  const html = await loadPage(event.path);
  if (html === null) failed++;

  const description = html === null ? null : extractDescription(html);
  if (description) found++;
  descriptions[event.id] = description;

  const progress = `${index + 1}/${events.length}`.padStart(7);
  console.log(`${progress}  ${String(description?.length ?? 0).padStart(5)} chars  ${event.title}`);
  await sleep(DELAY_MS);
}

writeFileSync('descriptions.json', JSON.stringify(descriptions, null, 2) + '\n');
console.log(`\nSaved descriptions.json: ${found} with text, ${events.length - found} without (${failed} pages failed to load).`);
