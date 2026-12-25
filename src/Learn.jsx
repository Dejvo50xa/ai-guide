import { typeset } from './typography.js';
import { useContext, useEffect, useRef, useState } from 'react';
import { Mark, SectionHead } from './Explore.jsx';
import { copyText } from './clipboard.js';
import { StudioContext } from './Studio.jsx';
import { useContent } from './i18n.jsx';
import { checkPrompt, MIN_LENGTH } from './practice.mjs';
import { normalize } from './text.mjs';

export function Paths() {
  const { paths } = useContent();
  const { choose } = useContext(StudioContext);
  const [active, setActive] = useState(paths.items[0].id);
  const path = paths.items.find((p) => p.id === active);
  return (
    <section id="profese" className="section wrap" aria-labelledby="profese-title">
      <SectionHead id="profese-title" kicker={paths.kicker} title={paths.title} text={paths.text} />
      <div className="chips" role="group" aria-label={paths.tabsLabel}>
        {paths.items.map((p) => (
          <button
            type="button"
            key={p.id}
            className="chip"
            aria-pressed={p.id === active}
            onClick={() => setActive(p.id)}
          >
            {typeset(p.name)}
          </button>
        ))}
      </div>
      <p className="path-intro" aria-live="polite">
        {typeset(path.intro)}
      </p>
      <div className="grid cols-3 swap" key={path.id}>
        {path.tasks.map((task) => (
          <article className="card path-task" key={task.title}>
            <h3>{typeset(task.title)}</h3>
            <p className="situation">
              <span className="sr-only">{typeset(paths.situation)}: </span>
              {typeset(task.situation)}
            </p>
            <div>
              <h4>{typeset(paths.checksTitle)}</h4>
              <ul className="check-list" style={{ marginTop: 'var(--xs)' }}>
                {task.checks.map((c) => (
                  <li key={c}>
                    <Mark kind="check" />
                    <span>{typeset(c)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                choose({
                  id: path.id + ':' + task.title,
                  tool: paths.tool,
                  steps: task.situation,
                  fields: task.fields,
                })
              }
            >
              {typeset(paths.open)}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CopyButton({ text, labels, className = 'btn btn-small btn-secondary' }) {
  const [state, setState] = useState('idle');
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    setState((await copyText(text)) ? 'done' : 'error');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2200);
  }
  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">
        {state === 'done' ? '✓ ' + labels.copied : state === 'error' ? labels.copyFailed : labels.copy}
      </span>
    </button>
  );
}

function TechniqueDialog({ t, labels, onClose }) {
  const ref = useRef(null);
  // Close natively first so the page stops being inert and focus can return to the opener,
  // then tell React. The native 'close' event is only a fallback; it isn't dispatched reliably.
  const dismiss = () => {
    if (ref.current?.open) ref.current.close();
    onClose();
  };
  // No close() in cleanup: it would fire onClose during StrictMode's effect re-run. Removing the
  // element from the page already ends the modal state.
  useEffect(() => {
    const el = ref.current;
    if (!el.open) el.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="technique-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="sheet-body">
        <div className="sheet-head">
          <div>
            <span className="sr-only">{typeset(labels.dialogKicker)}</span>
            <h2 id="technique-title">{typeset(t.name)}</h2>
          </div>
          <button type="button" className="close" aria-label={labels.close} onClick={dismiss}>
            ×
          </button>
        </div>
        <p>{typeset(t.co)}</p>
        <div>
          <div className="label label-weak">✗ {typeset(labels.weak)}</div>
          <div className="prompt-box prompt-weak">{typeset(t.spatne)}</div>
        </div>
        <div>
          <div className="label label-strong">
            ✓ {typeset(labels.strong)}{' '}
            <CopyButton
              text={t.dobre}
              labels={{ copy: labels.copy, copied: labels.copied, copyFailed: labels.copyFailed }}
            />
          </div>
          <div className="prompt-box">{typeset(t.dobre)}</div>
        </div>
        <div className="callout" style={{ marginTop: 0 }}>
          <span className="icon">
            <Mark />
          </span>
          <p>
            <strong>{typeset(labels.tip)}:</strong> {typeset(t.tip)}
          </p>
        </div>
      </div>
    </dialog>
  );
}

export function Techniques() {
  const { techniques, templates } = useContent();
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const opener = useRef(null);
  const shown = techniques.items.filter((t) => filter === 'all' || String(t.lvl) === filter);
  function close() {
    setOpen(null);
    opener.current?.focus();
  }
  return (
    <>
      <section id="techniky" className="section wrap" aria-labelledby="techniky-title">
        <SectionHead
          id="techniky-title"
          kicker={techniques.kicker}
          title={techniques.title}
          text={techniques.text}
        />
        <div
          className="chips"
          role="group"
          aria-label={techniques.filterLabel}
          style={{ marginBottom: 'var(--gap-20)' }}
        >
          {techniques.filters.map(([id, label]) => (
            <button
              type="button"
              key={id}
              className="chip"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {typeset(label)}
            </button>
          ))}
        </div>
        <div className="grid cols-3 swap" key={filter}>
          {shown.map((t) => (
            <button
              type="button"
              key={t.id}
              className="card technique clickable"
              data-level={t.lvl}
              aria-haspopup="dialog"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(t);
              }}
            >
              <span className="technique-top">
                <span className="icon">
                  <Mark kind="book" />
                </span>
                <span className="tag">{typeset(t.tag)}</span>
              </span>
              <h3>{typeset(t.name)}</h3>
              <p>{typeset(t.kdy)}</p>
              <span className="more">{typeset(techniques.show)}</span>
            </button>
          ))}
        </div>
        {open && (
          <TechniqueDialog
            t={open}
            labels={{
              ...techniques,
              copy: templates.copy,
              copied: templates.copied,
              copyFailed: templates.copyFailed,
            }}
            onClose={close}
          />
        )}
      </section>
    </>
  );
}

export function Mistakes() {
  const { mistakes } = useContent();
  return (
    <section id="chyby" className="section wrap" aria-labelledby="chyby-title">
      <SectionHead id="chyby-title" kicker={mistakes.kicker} title={mistakes.title} text={mistakes.text} />
      <ul className="grid cols-2" style={{ listStyle: 'none', padding: 0 }}>
        {mistakes.items.map((m) => (
          <li className="mistake" key={m.p}>
            <strong>{typeset(m.p)}</strong>
            <span>{typeset(m.fix)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Practice() {
  const { practice, lang } = useContent();
  const [active, setActive] = useState(practice.exercises[0].id);
  const [drafts, setDrafts] = useState({});
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [showModel, setShowModel] = useState(false);
  const exercise = practice.exercises.find((e) => e.id === active);
  const text = drafts[active] || '';

  function select(id) {
    setActive(id);
    setResults(null);
    setError('');
    setShowModel(false);
  }
  function check() {
    if (!text.trim()) {
      setError(practice.empty);
      setResults(null);
      return;
    }
    setError(text.trim().length < MIN_LENGTH ? practice.tooShort : '');
    setResults(checkPrompt(text, lang));
  }
  function reset() {
    setDrafts({ ...drafts, [active]: '' });
    setResults(null);
    setError('');
    setShowModel(false);
  }
  const found = results ? results.filter((r) => r.found).length : 0;

  return (
    <section id="trenink" className="section band" aria-labelledby="trenink-title">
      <div className="wrap">
        <SectionHead
          id="trenink-title"
          kicker={practice.kicker}
          title={practice.title}
          text={practice.text}
        />
        <div
          className="chips"
          role="group"
          aria-label={practice.tabsLabel}
          style={{ marginBottom: 'var(--gap-20)' }}
        >
          {practice.exercises.map((e, i) => (
            <button
              type="button"
              key={e.id}
              className="chip"
              aria-pressed={e.id === active}
              onClick={() => select(e.id)}
            >
              {i + 1}. {typeset(e.title)}
            </button>
          ))}
        </div>
        <div className="practice">
          <div className="card practice-main">
            <div>
              <div className="label label-weak">{typeset(practice.weakLabel)}</div>
              <div className="prompt-box prompt-weak">{typeset(exercise.weak)}</div>
            </div>
            <div>
              <div className="label">{typeset(practice.situationLabel)}</div>
              <p style={{ color: 'var(--ink)' }}>{typeset(exercise.situation)}</p>
            </div>
            <label className="field">
              {typeset(practice.inputLabel)}
              <textarea
                rows={7}
                placeholder={practice.placeholder}
                value={text}
                aria-invalid={error === practice.empty || undefined}
                aria-describedby="practice-error"
                onChange={(e) => {
                  setDrafts({ ...drafts, [active]: e.target.value });
                  if (error) setError('');
                }}
              />
            </label>
            <p id="practice-error" className="status" role="status" style={{ color: 'var(--warn)' }}>
              {typeset(error)}
            </p>
            <div className="practice-buttons">
              <button type="button" className="btn" onClick={check}>
                {typeset(practice.check)}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                aria-expanded={showModel}
                aria-controls="practice-model"
                onClick={() => setShowModel(!showModel)}
              >
                {showModel ? practice.hide : practice.reveal}
              </button>
              {text && (
                <button type="button" className="btn btn-secondary" onClick={reset}>
                  {typeset(practice.reset)}
                </button>
              )}
            </div>
          </div>
          <div className="card results" aria-live="polite">
            {results ? (
              <>
                <h3>{typeset(practice.resultTitle(found, results.length))}</h3>
                <ul className="result-list stagger">
                  {results.map((r) => {
                    const meta = practice.checks.find((c) => c.id === r.id);
                    return (
                      <li key={r.id} className={r.found ? 'found' : 'missing'}>
                        <span className="mark" aria-hidden="true">
                          {r.found ? '✓' : '!'}
                        </span>
                        <div>
                          <strong>{typeset(meta.label)}</strong>
                          {!r.found && <span>{typeset(meta.hint)}</span>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
                {found === results.length && <p>{typeset(practice.allDone)}</p>}
              </>
            ) : (
              <ul className="result-list">
                {practice.checks.map((c) => (
                  <li key={c.id}>
                    <span
                      className="mark"
                      aria-hidden="true"
                      style={{ border: '1px solid var(--line-strong)' }}
                    >
                      ·
                    </span>
                    <div>
                      <strong>{typeset(c.label)}</strong>
                      <span>{typeset(c.hint)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <p className="note">{typeset(practice.note)}</p>
          </div>
        </div>
        <div
          id="practice-model"
          className="card model-answer"
          hidden={!showModel}
          style={{ marginTop: 'var(--gap-20)' }}
        >
          <div className="label label-strong">{typeset(practice.modelLabel)}</div>
          <pre className="prompt-box">{exercise.model}</pre>
          <p>
            <strong>{typeset(practice.whyLabel)}:</strong> {typeset(exercise.why)}
          </p>
        </div>
      </div>
    </section>
  );
}

function LoopSimulator() {
  const { loop } = useContent();
  // `turns` counts steps travelled, always forwards, so the marker never spins backwards from 6 to 1.
  const [{ step, turns }, setPos] = useState({ step: 0, turns: 0 });
  const [playing, setPlaying] = useState(false);
  const n = loop.steps.length;
  const moveTo = (i) => setPos((p) => ({ step: i, turns: p.turns + ((i - p.step + n) % n) }));
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setPos((p) => ({ step: (p.step + 1) % n, turns: p.turns + 1 })), 1700);
    return () => clearTimeout(t);
  }, [playing, step, n]);
  const cur = loop.steps[step];
  const R = 118,
    c = 150;
  const go = (i) => {
    setPlaying(false);
    moveTo(i);
  };
  return (
    <div className="loop">
      <svg
        viewBox="0 0 300 300"
        role="group"
        aria-label={loop.stepsLabel}
        className={playing ? 'playing' : undefined}
      >
        <circle
          className="loop-track"
          cx={c}
          cy={c}
          r={R}
          fill="none"
          stroke="var(--line-strong)"
          strokeDasharray="4 6"
        />
        <g
          className="loop-marker"
          style={{ transform: `rotate(${turns * (360 / n)}deg)` }}
          aria-hidden="true"
        >
          <circle cx={c} cy={c - R} r="31" />
        </g>
        {loop.steps.map((st, i) => {
          const a = (i / loop.steps.length) * Math.PI * 2 - Math.PI / 2;
          const x = c + Math.cos(a) * R,
            y = c + Math.sin(a) * R;
          return (
            <g
              key={st.k}
              className={'loop-node' + (i === step ? ' on' : '')}
              role="button"
              tabIndex={0}
              aria-label={`${i + 1}. ${st.name}`}
              aria-pressed={i === step}
              onClick={() => go(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  go(i);
                }
              }}
            >
              <circle cx={x} cy={y} r={i === step ? 28 : 26} />
              <text x={x} y={y + 5} textAnchor="middle">
                {i + 1}
              </text>
            </g>
          );
        })}
        <circle className="loop-center" cx={c} cy={c} r="48" />
        <text
          x={c}
          y={c - 2}
          textAnchor="middle"
          fill="var(--accent)"
          style={{ font: '800 var(--small) var(--head)', letterSpacing: 1 }}
        >
          {typeset(cur.k)}
        </text>
        <text
          x={c}
          y={c + 16}
          textAnchor="middle"
          fill="var(--muted)"
          style={{ font: '500 var(--small) var(--body)' }}
        >
          {typeset(cur.name)}
        </text>
      </svg>
      <div className="loop-panel">
        <div className="studio-actions">
          <button type="button" className="btn" onClick={() => setPlaying(!playing)}>
            {playing ? '❚❚ ' + loop.pause : '▶ ' + loop.play}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => go((step + 1) % loop.steps.length)}
          >
            {typeset(loop.next)}
          </button>
        </div>
        <div className="card" aria-live="polite">
          <div className="swap" key={step} style={{ display: 'grid', gap: 'var(--s)' }}>
            <span className="loop-step">
              {step + 1}. {typeset(cur.k)} · {typeset(cur.name)}
            </span>
            <div className="prompt-box loop-code">{typeset(cur.txt)}</div>
            <p>{typeset(cur.detail)}</p>
          </div>
        </div>
        <div className="loop-progress" aria-hidden="true">
          {loop.steps.map((s, i) => (
            <span key={s.k} className={i === step ? 'on' : ''} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Agents() {
  const { agents, loop } = useContent();
  return (
    <>
      <section id="agenti" className="section wrap" aria-labelledby="agenti-title">
        <SectionHead id="agenti-title" kicker={agents.kicker} title={agents.title} text={agents.text} />
        <div className="grid cols-3">
          {agents.parts.map((p) => (
            <article className="card part" key={p.name}>
              <span className="icon">
                <Mark kind="flow" />
              </span>
              <h3>{typeset(p.name)}</h3>
              <p>{typeset(p.desc)}</p>
            </article>
          ))}
        </div>
        <div className="subhead">
          <h3>{typeset(agents.archTitle)}</h3>
          <p>{typeset(agents.archText)}</p>
        </div>
        <div className="grid">
          {agents.architectures.map((a) => (
            <article className="card arch" key={a.name}>
              <span className="arch-level">{typeset(a.lvl)}</span>
              <div>
                <h4>{typeset(a.name)}</h4>
                <p>{typeset(a.how)}</p>
                <dl>
                  <div>
                    <dt>{typeset(agents.when)}:</dt>
                    <dd>{typeset(a.when)}</dd>
                  </div>
                  <div>
                    <dt>{typeset(agents.uses)}:</dt>
                    <dd>{typeset(a.uses)}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="smycka" className="section band" aria-labelledby="smycka-title">
        <div className="wrap">
          <SectionHead id="smycka-title" kicker={loop.kicker} title={loop.title} text={loop.text} />
          <LoopSimulator />
          <div className="subhead">
            <h3>{typeset(loop.principlesTitle)}</h3>
            <p>{typeset(loop.principlesText)}</p>
          </div>
          <div className="grid cols-3">
            {loop.principles.map((p) => (
              <article className="card part" key={p.name}>
                <span className="icon">
                  <Mark kind="check" />
                </span>
                <h3>{typeset(p.name)}</h3>
                <p>{typeset(p.desc)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Templates() {
  const { templates } = useContent();
  return (
    <section id="sablony" className="section wrap" aria-labelledby="sablony-title">
      <SectionHead
        id="sablony-title"
        kicker={templates.kicker}
        title={templates.title}
        text={templates.text}
      />
      <div className="grid cols-2">
        {templates.items.map((s) => (
          <article className="card template" key={s.name}>
            <div className="template-top">
              <h3>{typeset(s.name)}</h3>
              <span className="tag">{typeset(s.tag)}</span>
            </div>
            <pre className="prompt-box">{s.text}</pre>
            <CopyButton text={s.text} labels={templates} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function Glossary() {
  const { glossary, locale } = useContent();
  const [q, setQ] = useState('');
  const query = normalize(q.trim());
  const items = glossary.items
    .filter((g) => normalize(g.t + ' ' + g.d).includes(query))
    .sort((a, b) => a.t.localeCompare(b.t, locale));
  return (
    <section id="slovnik" className="section band" aria-labelledby="slovnik-title">
      <div className="wrap">
        <SectionHead
          id="slovnik-title"
          kicker={glossary.kicker}
          title={glossary.title}
          text={glossary.text}
        />
        <label className="field search glossary-search">
          <span className="sr-only">{typeset(glossary.searchLabel)}</span>
          <Mark kind="search" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={glossary.placeholder(glossary.items.length)}
          />
        </label>
        <dl className="grid cols-3">
          {items.map((g) => (
            <div className="card term" key={g.t}>
              <dt>{typeset(g.t)}</dt>
              <dd>{typeset(g.d)}</dd>
            </div>
          ))}
        </dl>
        <p className="status" role="status">
          {items.length ? '' : glossary.empty(q)}
        </p>
      </div>
    </section>
  );
}

export function Faq() {
  const { faq } = useContent();
  return (
    <section id="faq" className="section wrap" aria-labelledby="faq-title">
      <SectionHead id="faq-title" kicker={faq.kicker} title={faq.title} />
      <div className="faq">
        {faq.items.map((f) => (
          <details key={f.q}>
            <summary>{typeset(f.q)}</summary>
            <p>{typeset(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
