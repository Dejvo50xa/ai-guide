import { useEffect, useState } from 'react';
import { useContent } from './i18n.jsx';
import { routes } from './routes.mjs';

export default function SiteNav({ page }) {
  const { nav, lang } = useContent();
  const [open, setOpen] = useState(false);
  // Close the mobile menu on Esc, or when the window grows wide enough to show the desktop links.
  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 1081px)');
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); document.querySelector('.menu-toggle')?.focus(); } };
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => { document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [open]);
  const urls = routes[lang];
  const links = nav.links.map(([id, label]) => [id, label, urls[id]]);
  const builderHref = urls.tools + '#builder';
  const switchHref = routes[lang === 'cs' ? 'en' : 'cs'][page];
  return (
    <header className="site-header">
      <nav className="wrap" aria-label={nav.label}>
        <a className="brand" href={urls.home}><b>promptuj<span>ai</span></b></a>
        <div className="nav-links">
          {links.map(([id, label, url]) => <a key={id} href={url} aria-current={id === page ? 'page' : undefined}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="lang-switch" href={switchHref} hrefLang={nav.switchShort.toLowerCase()} lang={nav.switchShort.toLowerCase()} aria-label={`${nav.switchShort} – ${nav.switchLabel}`} title={nav.switchLabel}>{nav.switchShort}</a>
          <a className="btn btn-small nav-cta" href={builderHref}>{nav.cta}</a>
          <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? nav.close : nav.menu}</button>
        </div>
      </nav>
      {open && (
        <div className="mobile-nav" id="mobile-nav">
          {[...links, ['builder', nav.cta, builderHref]].map(([id, label, url]) => <a key={id} href={url} aria-current={id === page ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
          <a href={switchHref} hrefLang={nav.switchShort.toLowerCase()} lang={nav.switchShort.toLowerCase()}>{nav.switchLabel}</a>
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
            <a className="brand" href={routes[lang].home}><b>promptuj<span>ai</span></b></a>
            <p>{footer.about}</p>
          </div>
          {footer.columns.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>{links.map(([label, url]) => <li key={url + label}><a href={url}>{label}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>{footer.note}</span>
          <span><a className="link" href="https://github.com/Dejvo50xa/ai-guide" target="_blank" rel="noopener noreferrer">{footer.source} ↗</a> · © {new Date().getFullYear()} promptuj.ai</span>
        </div>
      </div>
    </footer>
  );
}
