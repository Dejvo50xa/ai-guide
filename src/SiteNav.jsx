import { typeset } from './typography.js';
import { useEffect, useState } from 'react';
import { useContent } from './i18n.jsx';
import { routes } from './routes.mjs';

import { Mark } from './Explore.jsx';

function Wordmark() {
  return (
    <>
      <svg width="44" height="36" viewBox="0 0 44 36" aria-hidden="true" fill="none">
        <path
          d="M2 31 16 9l5.5 9L29 6l13 25H27L16 14l-9 14h10"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="3.1"
        />
        <path d="M28 0v8l11-5-11-3Z" className="flag" />
      </svg>
      <b>
        promptuj<span>ai</span>
      </b>
    </>
  );
}

export default function SiteNav({ page }) {
  const { nav, lang } = useContent();
  const [open, setOpen] = useState(false);
  // Close the mobile menu on Esc, or when the window grows wide enough to show the desktop links.
  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 1081px)');
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.querySelector('.menu-toggle')?.focus();
      }
    };
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);
  const urls = routes[lang];
  const links = nav.links.map(([id, label]) => [id, label, urls[id]]);
  const builderHref = urls.tools + '#builder';
  const switchHref = routes[lang === 'cs' ? 'en' : 'cs'][page];
  return (
    <header className="site-header">
      <nav className="wrap" aria-label={nav.label}>
        <a className="brand" href={urls.home}>
          <Wordmark />
        </a>
        <div className="nav-links">
          {links.map(([id, label, url]) => (
            <a key={id} href={url} aria-current={id === page ? 'page' : undefined}>
              {typeset(label)}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a
            className="lang-switch"
            href={switchHref}
            hrefLang={nav.switchShort.toLowerCase()}
            lang={nav.switchShort.toLowerCase()}
            aria-label={`${nav.switchShort} – ${nav.switchLabel}`}
            title={nav.switchLabel}
          >
            <Mark kind="globe" />
            {typeset(nav.switchShort)}
          </a>
          <a className="btn btn-small nav-cta" href={builderHref}>
            <Mark kind="pencil" />
            {typeset(nav.cta)}
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
            aria-label={open ? nav.close : nav.menu}
          >
            <Mark kind={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>
      {open && (
        <div className="mobile-nav" id="mobile-nav">
          {[...links, ['builder', nav.cta, builderHref]].map(([id, label, url]) => (
            <a
              key={id}
              href={url}
              aria-current={id === page ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {typeset(label)}
            </a>
          ))}
          <a href={switchHref} hrefLang={nav.switchShort.toLowerCase()} lang={nav.switchShort.toLowerCase()}>
            {typeset(nav.switchLabel)}
          </a>
        </div>
      )}
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

export function Footer() {
  const { footer, lang } = useContent();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="brand" href={routes[lang].home}>
              <Wordmark />
            </a>
            <p>{typeset(footer.about)}</p>
          </div>
          {footer.columns.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{typeset(title)}</h2>
              <ul>
                {links.map(([label, url]) => (
                  <li key={url + label}>
                    <a href={url}>{typeset(label)}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>{typeset(footer.note)}</span>
          <span>
            <a
              className="link"
              href="https://github.com/Dejvo50xa/ai-guide"
              target="_blank"
              rel="noopener noreferrer"
            >
              {typeset(footer.source)}
            </a>{' '}
            · © {typeset(new Date().getFullYear())} promptujai.cz
          </span>
        </div>
      </div>
    </footer>
  );
}
