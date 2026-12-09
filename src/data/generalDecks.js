// The two general 5G-MAG slide decks (the Slides artifacts kept in admin-graphics/slides/slides_artifacts). `pages` is the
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
];
