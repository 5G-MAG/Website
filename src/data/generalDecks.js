// The general 5G-MAG slide decks shown in the top row of /decks: General, Software Accelerator and the Projects Deck
// (an overview of every project: concept, at a glance, where we stand, repositories; built in admin-graphics/slides). `pages` is the
// number of pages of the PDF itself, counted by scripts/build-deck-pages.js on every dev and build run, so replacing a PDF
// updates it.
import DECK_PAGES from './deckPages.json';

export const GENERAL_DECKS = [
  {
    id: 'general',
    title: '5G-MAG General Deck',
    file: '/docs/Overview.pdf',
    cover: '/assets/images/projects/general-deck-cover.jpg',
    pages: DECK_PAGES['/docs/Overview.pdf'],
  },
  {
    id: 'software-accelerator',
    title: '5G-MAG Software Accelerator Deck',
    file: '/docs/Software_Accelerator.pdf',
    cover: '/assets/images/projects/software-accelerator-deck-cover.jpg',
    pages: DECK_PAGES['/docs/Software_Accelerator.pdf'],
  },
  {
    id: 'projects',
    title: '5G-MAG Projects Deck',
    file: '/docs/Projects.pdf',
    cover: '/assets/images/projects/projects-deck-cover.jpg',
    pages: DECK_PAGES['/docs/Projects.pdf'],
  },
];

// Special decks for an occasion, shown above the general decks on /decks: the PDF and, where it plays as a deck (doors
// that open, transitions), the PowerPoint file. The Christmas deck is the Projects Deck behind an advent calendar cover.
export const SPECIAL_DECKS = [
  {
    id: 'seasons-greetings-2026',
    title: "Season's Greetings 2026",
    file: '/docs/Seasons_Greetings_2026.pdf',
    pptx: '/docs/Seasons_Greetings_2026.pptx',
    cover: '/assets/images/projects/seasons-greetings-2026-deck-cover.jpg',
    pages: DECK_PAGES['/docs/Seasons_Greetings_2026.pdf'],
  },
];
