import { Fragment } from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';
import JoinTheEffort from '@site/src/components/JoinTheEffort';
import { BASKETS, ALL_PROJECTS } from '@site/src/data/baskets';
import { PROJECT_DECKS } from '@site/src/data/projectDecks';
import { GENERAL_DECKS, SPECIAL_DECKS } from '@site/src/data/generalDecks';
import deckStyles from './styles.module.css';

const ICON = (
  <>
    <path d="M3 4h18" />
    <path d="M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-10" />
    <path d="M12 16v4" />
    <path d="M9 20h6" />
    <path d="M8 12l3 -3l2 2l3 -3" />
  </>
);

// A deck: the cover of its first slide, its title, its length, and where to get it. The page is built from the deck data
// (src/data/projectDecks.js, src/data/generalDecks.js) and the taxonomy, so a deck added there appears here.
function DeckTile({ cover, title, pages, file, pptx, page, pageLabel }) {
  const pdf = useBaseUrl(file);
  const ppt = useBaseUrl(pptx || file);
  const img = useBaseUrl(cover);
  return (
    <article className={deckStyles.tile}>
      <a href={pdf} target="_blank" rel="noreferrer" className={deckStyles.coverLink}>
        <img src={img} alt={`Cover slide of the deck ${title}`} width="1280" height="720" loading="lazy" className={deckStyles.cover} />
      </a>
      <h3 className={deckStyles.title}>{title}</h3>
      <div className={deckStyles.meta}>
        <span>{pages} slides</span>
        <span className={deckStyles.actions}>
          <a href={pdf} target="_blank" rel="noreferrer">Download (PDF)</a>
          {pptx && <a href={ppt} download>Download (PowerPoint)</a>}
          {page && <Link to={page}>{pageLabel || 'Project page'}</Link>}
        </span>
      </div>
    </article>
  );
}

// The taxonomy project behind a deck slug (/tech/<slug>): the area it belongs to and its page title.
function projectOf(slug) {
  const last = (u) => (u || '').replace(/\/$/, '').split('/').pop();
  // by the last part of its Technology address, or of its software page when it has no analysis page of that name
  const matches = ALL_PROJECTS.filter((p) => last(p.tech_url) === slug || last(p.doc_url) === slug);
  return matches.find((p) => p.type === 'project' || p.type === 'reference-tool' || p.type === 'platform') || matches[0] || null;
}

export default function Decks() {
  const groups = BASKETS.map((b) => ({
    basket: b,
    decks: Object.entries(PROJECT_DECKS)
      .map(([slug, d]) => ({ slug, d, project: projectOf(slug) }))
      .filter((x) => x.project && x.project.basket === b.key),
  })).filter((g) => g.decks.length > 0);
  const placed = new Set(groups.flatMap((g) => g.decks.map((x) => x.slug)));
  const others = Object.entries(PROJECT_DECKS).filter(([slug]) => !placed.has(slug));

  return (
    <Layout
      title="Slide Decks"
      description="Learn more about our work with the following slides."
    >
      <main>
        {/* The format of the pages beside it under About Us (Structure, Partnerships, Contact): the banner, a lead line, then the sections as
            plain headings in the documentation typography and spacing. */}
        <div className="container margin-vert--lg">
          <div className="theme-doc-markdown markdown">
            <div className="topic-banner">
              <div className="topic-banner__icon-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  {ICON}
                </svg>
              </div>
              <div className="topic-banner__text">
                <span className="topic-banner__kicker">About Us</span>
                <h1>Slide Decks</h1>
              </div>
            </div>

            <p>Learn more about our work with the following slides.</p>

            <h2>Season&apos;s Greetings</h2>
            <div className={deckStyles.grid}>
              {SPECIAL_DECKS.map((d) => (
                <DeckTile key={d.id} cover={d.cover} title={d.title} pages={d.pages} file={d.file} pptx={d.pptx} />
              ))}
            </div>

            <h2>About us, the Software Accelerator and our projects</h2>
            <div className={deckStyles.grid}>
              {GENERAL_DECKS.map((d) => (
                <DeckTile key={d.id} cover={d.cover} title={d.title} pages={d.pages} file={d.file} />
              ))}
            </div>

            <h2>The projects</h2>
            {groups.map((g) => (
              <Fragment key={g.basket.key}>
                <h3>{g.basket.title}</h3>
                <div className={deckStyles.grid}>
                  {g.decks.map(({ slug, d, project }) => (
                    <DeckTile
                      key={slug}
                      cover={`/assets/images/projects/${slug}-deck-cover.jpg`}
                      title={d.title}
                      pages={d.pages}
                      file={`/docs/${slug}.pdf`}
                      page={project.tech_url}
                    />
                  ))}
                </div>
              </Fragment>
            ))}
            {others.length > 0 && (
              <>
                <h3>Other projects</h3>
                <div className={deckStyles.grid}>
                  {others.map(([slug, d]) => (
                    <DeckTile
                      key={slug}
                      cover={`/assets/images/projects/${slug}-deck-cover.jpg`}
                      title={d.title}
                      pages={d.pages}
                      file={`/docs/${slug}.pdf`}
                      page={projectOf(slug)?.tech_url || projectOf(slug)?.doc_url}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <JoinTheEffort alt variant="tool" />
      </main>
    </Layout>
  );
}
