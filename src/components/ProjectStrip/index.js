import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { familyForPath } from '@site/src/utils/projectFamily';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { TECH_OVERVIEW } from '@site/src/data/techOverviews';
import { PROJECT_DECKS } from '@site/src/data/projectDecks';
import { displayNameOf, projectTitleOf, typeOf, isTestbed } from '@site/src/data/baskets';
import styles from './styles.module.css';

function softwareLabel(p) {
  const t = typeOf(p);
  if (t === 'validation-tool') return 'Validation Tool';
  if (isTestbed(p)) return t === 'evaluation-framework' ? 'Evaluation Framework' : 'Testbed';
  return 'Reference Tools';
}

export default function ProjectStrip({ contained = false }) {
  const { pathname } = useLocation();
  const family = familyForPath(pathname);
  const lead = family.find((p) => p.type === 'project') || family[0];
  const tech = family.find((p) => p.tech_url)?.tech_url;
  const slug = (tech || '').replace(/\/$/, '').split('/').pop();
  const deckUrl = useBaseUrl(`/docs/${slug}.pdf`);      // the project's slide deck, a PDF in static/docs
  const spec = family.find((p) => p.standards_url)?.standards_url;
  const software = family.filter((p) => p.doc_url);
  const items = [
    tech && { label: 'Technology', to: TECH_OVERVIEW[tech] || tech, base: tech },
    spec && { label: 'Specifications', to: spec },
    ...software.map((p) => ({
      label: softwareLabel(p) !== 'Reference Tools' || software.length > 1 ? displayNameOf(p) : 'Software',
      to: p.doc_url,
    })),
  ].filter(Boolean);
  if (family.length === 0 || items.length < 2) return null;
  const active = items.reduce((best, it) => {
    const base = (it.base || it.to).replace(/\/$/, '');
    const hit = pathname === base || pathname.startsWith(base + '/');
    return hit && (!best || base.length > (best.base || best.to).replace(/\/$/, '').length) ? it : best;
  }, null);
  const strip = (
    <nav className={styles.strip} aria-label="Pages of this project">
      {/* under the project hero the title is already on the page: say where the links go; on a documentation page the project's name is the context */}
      <span className={styles.name}>{contained ? 'Go directly to:' : projectTitleOf(lead)}</span>
      <ul className={styles.list}>
        {items.map((it) => (
          <li key={it.to + it.label}>
            <Link to={it.to} className={`${styles.item} ${active === it ? styles.active : ''}`} aria-current={active === it ? 'page' : undefined}>
              {it.label}
            </Link>
          </li>
        ))}
        {PROJECT_DECKS[slug] && (
          <li>
            <a href={deckUrl} target="_blank" rel="noopener noreferrer" className={styles.item}>
              Slides
            </a>
          </li>
        )}
      </ul>
    </nav>
  );
  return contained ? <div className="container" style={{ paddingTop: '1rem' }}>{strip}</div> : strip;
}
