import { typeset } from './typography.js';
import { useState } from 'react';
import { useContent } from './i18n.jsx';
import { copyText } from './clipboard.js';
import { normalize } from './text.mjs';

const paths = {
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5.5-4.5-2.7 6.3-6.3 2.7 2.7-6.3Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5 4 5 16 0 20-5-4-5-16 0-20Z',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  route:
    'M8 17.5A2.5 2.5 0 1 1 3 17.5a2.5 2.5 0 0 1 5 0Zm8-12A2.5 2.5 0 1 1 21 5.5a2.5 2.5 0 0 1-5 0ZM8 17.5h9a3 3 0 1 0 0-6H7a3 3 0 1 1 0-6h9',
  pencil: 'M13 4H4v16h16v-9M19 2l3 3L13 14l-4 1 1-4Z',
  pages: 'M5 5V2h15v16h-3M2 6h14v16H2ZM6 11h6m-6 4h6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  menu: 'M2 7h20M2 16h20',
  close: 'M5 5l14 14M5 19 19 5',
  spark: 'M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9Z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  book: 'M3 4h6l3 2 3-2h6v16h-6l-3 2-3-2H3ZM12 6v16',
  search: 'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
  flow: 'M4 4h6v6H4Zm10 10h6v6h-6ZM10 7h7v7M7 10v7h7',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  check: 'm5 12 4 4L19 6',
  star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L2 9.6l6.2-.9Z',
};
export function Mark({ kind = 'spark' }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[kind] || paths.spark} />
    </svg>
  );
}

// Display headings only. Routes, headings used as IDs, and training data are shared.
const headlines = {
  'ukoly-title': 'Co chceš dnes vyřešit?',
  'builder-title': 'Sestav si vlastní prompt',
  'modely-title': 'Vyber model podle úkolu',
  'workflow-title': 'Jak se dostat od zadání k výsledku',
  'profese-title': 'Vyzkoušej si úkol ze své profese',
  'techniky-title': '12 technik pro přesnější odpovědi',
  'chyby-title': 'Jak opravit osm častých chyb v zadání',
  'agenti-title': 'Jak funguje AI agent',
  'sablony-title': 'Šest šablon, které si můžeš upravit',
  'slovnik-title': 'Co znamenají pojmy z AI?',
};

export function SectionHead({ kicker, title, text, children, id }) {
  const { lang } = useContent();
  const heading = lang === 'cs' ? (headlines[id] ?? title) : title;
  return (
    <div className="section-head">
      <div>
        <h2 id={id} tabIndex={-1}>
          {typeset(heading)}
        </h2>
        <span className="sr-only">{typeset(kicker)}</span>
        {text && <p>{typeset(text)}</p>}
      </div>
      {children}
    </div>
  );
}

// A prompt with each of its four parts labelled below.
export function ExampleCard() {
  const { example } = useContent();
  return (
    <figure className="example" aria-label={example.cardLabel}>
      <div>
        <div className="label label-weak">{typeset(example.weakLabel)}</div>
        <div className="prompt-box prompt-weak">{typeset(example.weak)}</div>
      </div>
      <div>
        <div className="label label-strong">{typeset(example.strongLabel)}</div>
        <div className="prompt-box hero-parts">
          {example.strongParts.map(([label, text]) => (
            <span key={label}>{typeset(text)} </span>
          ))}
        </div>
        <ul className="hero-legend" aria-label={example.partsLabel}>
          {example.strongParts.map(([label]) => (
            <li key={label}>{typeset(label)}</li>
          ))}
        </ul>
      </div>
      <figcaption>{typeset(example.cardNote)}</figcaption>
    </figure>
  );
}

const sources = {
  OpenAI: 'https://developers.openai.com/api/docs/models',
  Anthropic: 'https://platform.claude.com/docs/en/models/overview',
  Google: 'https://aistudio.google.com/docs/models',
};
const typeIcon = { text: 'spark', image: 'book', video: 'flow', audio: 'flow' };

export function ModelExplorer() {
  const { models } = useContent();
  const [task, setTask] = useState('all');
  const [q, setQ] = useState('');
  const query = normalize(q.trim());
  const visible = models.items.filter(
    (m) =>
      (task === 'all' || m.tasks.includes(task)) &&
      normalize([m.name, m.brand, m.tag, m.desc].join(' ')).includes(query),
  );
  return (
    <section id="modely" className="section wrap" aria-labelledby="modely-title">
      <SectionHead id="modely-title" kicker={models.kicker} title={models.title} text={models.text}>
        <span className="tag">{typeset(models.verified)}</span>
      </SectionHead>
      <div className="model-tools">
        <div className="chips" role="group" aria-label={models.filterLabel}>
          {models.tasks.map(([id, label]) => (
            <button
              type="button"
              key={id}
              className="chip"
              aria-pressed={task === id}
              onClick={() => setTask(id)}
            >
              {typeset(label)}
            </button>
          ))}
        </div>
        <label className="search field">
          <span className="sr-only">{typeset(models.searchLabel)}</span>
          <Mark kind="search" />
          <input
            type="search"
            placeholder={models.searchPlaceholder}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
      </div>
      <p className="note" style={{ marginBottom: 'var(--gap-20)' }}>
        {typeset(models.sourceNote)}
      </p>
      <div className="model-list">
        {visible.map((m) => (
          <article className="model-card" key={m.name}>
            <div className="model-meta">
              <span>{typeset(m.brand)}</span>
              <span className="tag">{typeset(m.tag)}</span>
            </div>
            <span className="model-symbol">
              <Mark kind={typeIcon[m.type]} />
            </span>
            <h3>{typeset(m.name)}</h3>
            <p>{typeset(m.desc)}</p>
            <div className="tip">{typeset(m.tip)}</div>
            <a className="link" href={m.url ?? sources[m.brand]} target="_blank" rel="noopener noreferrer">
              {typeset(models.official)}
            </a>
          </article>
        ))}
      </div>
      <p className="status" role="status" style={{ marginTop: 'var(--gap-14)' }}>
        {visible.length ? models.results(visible.length) : models.empty}
      </p>
      <div className="callout">
        <span className="icon">
          <Mark kind="search" />
        </span>
        <p>
          <strong>{typeset(models.tipTitle)}</strong> {typeset(models.tipText)}
        </p>
      </div>
    </section>
  );
}

export function Workflows() {
  const { workflows } = useContent();
  const [active, setActive] = useState(workflows.items[0].id);
  const [status, setStatus] = useState('');
  const current = workflows.items.find((w) => w.id === active);
  async function copy() {
    setStatus((await copyText(current.prompt)) ? workflows.copied : workflows.copyFailed);
  }
  // On narrow screens the detail sits below the list, so bring it into view after a choice.
  function select(id) {
    setActive(id);
    setStatus('');
    if (matchMedia('(max-width: 860px)').matches)
      requestAnimationFrame(() =>
        document.getElementById('workflow-detail')?.scrollIntoView({ block: 'start' }),
      );
  }
  return (
    <section id="workflow" className="section band" aria-labelledby="workflow-title">
      <div className="wrap">
        <SectionHead
          id="workflow-title"
          kicker={workflows.kicker}
          title={workflows.title}
          text={workflows.text}
        />
        <div className="workflow">
          <div className="workflow-list" role="group" aria-label={workflows.listLabel}>
            {workflows.items.map((w, i) => (
              <button type="button" key={w.id} aria-pressed={w.id === active} onClick={() => select(w.id)}>
                <span>0{i + 1}</span>
                <strong>{typeset(w.title)}</strong>
                <small>{typeset(w.time)}</small>
              </button>
            ))}
          </div>
          <article className="card" id="workflow-detail" aria-live="polite">
            <div className="workflow-detail swap" key={current.id}>
              <span className="kicker" style={{ margin: 0 }}>
                {typeset(current.time)}
              </span>
              <h3>{typeset(current.title)}</h3>
              <p>{typeset(current.desc)}</p>
              <ol>
                {current.steps.map((s) => (
                  <li key={s}>{typeset(s)}</li>
                ))}
              </ol>
              <div>
                <div className="label">
                  {typeset(workflows.promptLabel)}{' '}
                  <span style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 500 }}>
                    {typeset(workflows.promptHint)}
                  </span>
                </div>
                <pre className="prompt-box">{current.prompt}</pre>
              </div>
              <div>
                <button type="button" className="btn" onClick={copy}>
                  {typeset(workflows.copy)}
                </button>
              </div>
              <p className="status" role="status">
                {typeset(status)}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
