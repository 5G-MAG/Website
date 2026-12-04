#!/usr/bin/env node
// Builds src/data/deckPages.json, the number of pages of the two general decks (the PDFs named by `file:` in
// src/data/generalDecks.js), so the Slide Decks page shows the length of the deck that is really there and replacing a
// deck PDF needs no other edit. Like build-news-data.js it needs
// no network access and runs on every dev and build run (see package.json's pre* hooks).
//
// The count is read from the PDF itself: the largest /Count of a page-tree node (the root) or, when the page tree is
// packed in an object stream, the number of /Type /Page objects. A PDF whose pages cannot be counted fails the run
// with its name, so a wrong number never reaches the site silently.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DECKS = path.join(ROOT, 'src', 'data', 'generalDecks.js');
const OUTPUT = path.join(ROOT, 'src', 'data', 'deckPages.json');

function countPages(buffer) {
  const text = buffer.toString('latin1');
  let root = 0;
  for (const m of text.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)|\/Count\s+(\d+)[^>]*?\/Type\s*\/Pages\b/g)) {
    root = Math.max(root, Number(m[1] || m[2]));
  }
  if (root > 0) return root;
  return (text.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
}

const files = [...fs.readFileSync(DECKS, 'utf8').matchAll(/file:\s*'(\/docs\/[^']+\.pdf)'/g)].map((m) => m[1]);
if (files.length === 0) throw new Error('build-deck-pages: no deck PDF found in src/data/generalDecks.js');

const pages = {};
for (const file of files.sort()) {
  const n = countPages(fs.readFileSync(path.join(ROOT, 'static', file)));
  if (!n) throw new Error(`build-deck-pages: cannot count the pages of static${file}`);
  pages[file] = n;
}

const json = `${JSON.stringify(pages, null, 2)}\n`;
if (!fs.existsSync(OUTPUT) || fs.readFileSync(OUTPUT, 'utf8') !== json) fs.writeFileSync(OUTPUT, json);
console.log(`build-deck-pages: ${Object.keys(pages).length} PDFs counted`);
