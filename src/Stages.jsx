import { typeset } from './typography.js';
import { useEffect, useState } from 'react';
import { ExampleCard, Mark } from './Explore.jsx';
import { CopyButton } from './Learn.jsx';
import { useContent } from './i18n.jsx';
import { countDone, loadProgress, recommendStage, saveProgress } from './progress.mjs';
import { routes } from './routes.mjs';

function ProgressBar({ done, total, label }) {
  return (
    <div className="progress">
      <span>{typeset(label)}</span>
      <span className="progress-track" aria-hidden="true">
        <i style={{ width: `${(done / total) * 100}%` }} />
      </span>
    </div>
  );
}

function Quiz() {
  const { home, stages, lang } = useContent();
  const { quiz } = home;
  const [checked, setChecked] = useState([]);
  const stage = stages.find((s) => s.id === recommendStage(quiz.skills, checked));
  const toggle = (id) =>
    setChecked(checked.includes(id) ? checked.filter((x) => x !== id) : [...checked, id]);
  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title">{typeset(quiz.title)}</h2>
      <p>{typeset(quiz.text)}</p>
      <div className="quiz-list">
        {quiz.skills.map((s) => (
          <label key={s.id}>
            <input type="checkbox" checked={checked.includes(s.id)} onChange={() => toggle(s.id)} />
            <span>{typeset(s.label)}</span>
          </label>
        ))}
      </div>
      <div className="quiz-result" role="status">
        {stage ? (
          <>
            <span>
              {typeset(quiz.result)}: <strong>{typeset(stage.name)}</strong>
            </span>
            <a className="btn btn-small" href={routes[lang][stage.id]}>
              {typeset(quiz.open)}
            </a>
          </>
        ) : (
          <>
            <span>{typeset(quiz.allDone)}</span>
            <a className="btn btn-small" href={routes[lang].catalog}>
              {typeset(quiz.allDoneLink)}
            </a>
          </>
        )}
      </div>
    </section>
  );
}

const text = {
  cs: {
    lines: ['Nauč se', 'používat AI'],
    intro:
      'Od prvního promptu až po vlastní AI agenty. Ve třech fázích tě čeká 18 krátkých kroků, které si vyzkoušíš na vlastním úkolu.',
    free: 'Zdarma a bez registrace',
    select: 'Kde chceš začít?',
    quiz: 'Doporučit fázi',
    close: 'Zavřít výběr',
    about: 'Každá fáze má šest kroků s jasným cílem. Začít můžeš kteroukoli.',
    saved: 'Web si tvůj postup pamatuje jen v tomto prohlížeči.',
    evidence: 'Co víme o učení s AI?',
    alt: 'Horská cesta od prvního tábora přes chatu až k vlajce na vrcholu.',
    map: 'Přímé odkazy na fáze',
  },
  en: {
    lines: ['Learn to', 'use AI'],
    intro:
      'From your first prompt to your own AI agents. Work through 18 short steps in three stages, using a real task of your own.',
    free: 'Free, no sign-up',
    select: 'Where will you start?',
    quiz: 'Find my stage',
    close: 'Close stage finder',
    about: 'Each stage has six steps with a clear goal. Start with any stage.',
    saved: 'Your progress is stored only in this browser.',
    evidence: 'What do we know about learning with AI?',
    alt: 'An alpine trail leading from camp past a cabin to the summit flag.',
    map: 'Direct links to stages',
  },
};

function Trail({ stage, number, progress }) {
  const { stageUi: ui, lang } = useContent();
  const done = countDone(stage, progress);
  const total = stage.steps.length;
  const action = done === total ? ui.review : done ? ui.resume : ui.start;
  const href = routes[lang][stage.id];
  return (
    <li className="trail">
      <div className="milestone" aria-hidden="true">
        0{number}
      </div>
      <img className="trail-art" width="360" height="222" src={'/art/' + stage.id + '.webp'} alt="" />
      <div className="trail-name">
        <h3>
          <a href={href}>
            <span className="sr-only">{typeset(ui.stage(number))}. </span>
            {typeset(stage.name)}
          </a>
        </h3>
        <span className="duration">
          <Mark kind="clock" />
          {typeset(stage.time)}
        </span>
      </div>
      <div className="trail-description">
        <p>{typeset(stage.forWhom)}</p>
        <details>
          <summary>{typeset(ui.outcomes)}</summary>
          <ul className="check-list">
            {stage.outcomes.map((o) => (
              <li key={o}>
                <Mark kind="check" />
                <span>{typeset(o)}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
      <ProgressBar done={done} total={total} label={ui.progress(done, total)} />
      <a className="btn btn-secondary trail-start" href={href} aria-label={action + ' · ' + stage.name}>
        {action}
      </a>
    </li>
  );
}

export function Home() {
  const { home, stages, stageUi: ui, lang } = useContent();
  const [progress] = useState(loadProgress);
  const [showQuiz, setShowQuiz] = useState(location.hash === '#quiz-title');
  const copy = text[lang];
  const urls = routes[lang];
  useEffect(() => {
    const reveal = () => {
      if (location.hash === '#quiz-title') {
        setShowQuiz(true);
        requestAnimationFrame(() => document.getElementById('quiz-title')?.scrollIntoView());
      }
    };
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);
  return (
    <>
      <section className="hero wrap" id="uvod" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">
            {typeset(copy.lines[0])}
            <br />
            {typeset(copy.lines[1])}
          </h1>
          <p className="hero-text">{typeset(copy.intro)}</p>
          <div className="hero-actions">
            <a className="btn primary" href="#cesta">
              <Mark kind="compass" />
              {typeset(home.primary)}
            </a>
            <span className="free">
              <Mark kind="check" />
              {typeset(copy.free)}
            </span>
          </div>
        </div>
        <nav className="landscape" aria-label={copy.map}>
          <img width="1536" height="1024" fetchPriority="high" src="/art/route.webp" alt={copy.alt} />
          {stages.map((s, i) => (
            <a
              key={s.id}
              className={'pin pin-' + s.id}
              href={urls[s.id]}
              aria-label={ui.stage(i + 1) + ' · ' + s.name}
            >
              <span>0{i + 1}</span>
              <b aria-hidden="true">{typeset(s.name)}</b>
            </a>
          ))}
        </nav>
      </section>

      <section className="journey" id="cesta" aria-labelledby="cesta-title">
        <div className="wrap">
          <div className="journey-head">
            <div>
              <h2 id="cesta-title">{typeset(copy.select)}</h2>
              <p>{typeset(copy.about)}</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary suggest"
              onClick={() => setShowQuiz(!showQuiz)}
              aria-expanded={showQuiz}
              aria-controls="finder"
            >
              <Mark kind={showQuiz ? 'close' : 'route'} />
              {showQuiz ? copy.close : copy.quiz}
            </button>
          </div>
          <div id="finder" hidden={!showQuiz}>
            <Quiz />
          </div>
          <ol className="trail-list">
            {stages.map((s, i) => (
              <Trail key={s.id} stage={s} progress={progress} number={i + 1} />
            ))}
          </ol>
          <p className="saved">
            <Mark kind="lock" />
            {typeset(copy.saved)}
          </p>
        </div>
      </section>

      <section className="research section wrap" aria-labelledby="facts-title">
        <h2 id="facts-title">{typeset(copy.evidence)}</h2>
        <div>
          {home.facts.map((f) => (
            <article className="fact" key={f.url}>
              <strong>{typeset(f.value)}</strong>
              <div>
                <p>{typeset(f.text)}</p>
                <a className="link" href={f.url} target="_blank" rel="noopener noreferrer">
                  {typeset(f.source)}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="kit section" aria-labelledby="home-tools-title">
        <div className="wrap kit-layout">
          <div>
            <h2 id="home-tools-title">{typeset(home.tools.title)}</h2>
            <img className="kit-art" src="/art/tools.webp" width="360" height="222" loading="lazy" alt="" />
          </div>
          <div className="directory">
            {home.tools.items.map((t, i) => (
              <a className="tool-link" key={t.href} href={t.href}>
                <Mark kind={['pencil', 'flow', 'pages', 'book'][i]} />
                <h3>{typeset(t.name)}</h3>
                <p>{typeset(t.text)}</p>
              </a>
            ))}
            <a className="btn" href={urls.tools}>
              {typeset(home.secondary)}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function Step({ step, number, open, done, onToggle, onDone }) {
  const { stageUi: ui, templates } = useContent();
  return (
    <li className={'step' + (done ? ' is-done' : '')} id={'krok-' + step.id}>
      <h3>
        <button
          type="button"
          id={`krok-${step.id}-btn`}
          aria-expanded={open}
          aria-controls={`krok-${step.id}-body`}
          onClick={onToggle}
        >
          <span className="step-num" aria-hidden="true">
            {done ? '✓' : number}
          </span>
          <span className="step-title">{typeset(step.title)}</span>
          <span className="step-time">{done ? ui.finished : step.time}</span>
        </button>
      </h3>
      <div className="step-body" id={`krok-${step.id}-body`} hidden={!open}>
        <p className="step-text">{typeset(step.text)}</p>
        {step.example && <ExampleCard />}
        <div>
          <h4>{typeset(ui.tasks)}</h4>
          <ol className="step-tasks">
            {step.tasks.map((t) => (
              <li key={t}>{typeset(t)}</li>
            ))}
          </ol>
        </div>
        {step.prompt && (
          <div>
            <div className="label">
              <span>
                {typeset(ui.prompt)}{' '}
                <span className="label-hint">{step.prompt.includes('[') ? ui.promptHint : ''}</span>
              </span>
              <CopyButton text={step.prompt} labels={templates} />
            </div>
            <pre className="prompt-box">{step.prompt}</pre>
          </div>
        )}
        {step.note && <p className="note">{typeset(step.note)}</p>}
        <div className="step-done">
          <p>
            <strong>{typeset(ui.doneWhen)}</strong> {typeset(step.done)}
          </p>
          <button type="button" className={'btn' + (done ? ' btn-secondary' : '')} onClick={onDone}>
            {done ? ui.unfinish : ui.finish}
          </button>
        </div>
      </div>
    </li>
  );
}

export function StagePage({ id, children }) {
  const { stages, stageUi: ui, lang } = useContent();
  const index = stages.findIndex((s) => s.id === id);
  const stage = stages[index];
  const next = stages[index + 1];
  const [progress, setProgress] = useState(loadProgress);
  const [notice, setNotice] = useState('');
  const doneIds = progress[id] || [];
  const done = countDone(stage, progress),
    total = stage.steps.length;
  // Open the step named in the address, otherwise the first unfinished one.
  const [open, setOpen] = useState(() => {
    const linked = stage.steps.find((s) => location.hash === '#krok-' + s.id);
    return (linked || stage.steps.find((s) => !doneIds.includes(s.id)))?.id ?? null;
  });
  // After a step is finished, the next one opens above or below: move focus and view to it.
  const [focusTarget, setFocusTarget] = useState(null);
  useEffect(() => {
    if (!focusTarget) return;
    const el = document.getElementById(focusTarget.id);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, [focusTarget]);

  function store(ids) {
    const all = { ...loadProgress(), [id]: ids };
    setProgress(all);
    setNotice(saveProgress(all) ? '' : ui.storageFailed);
  }
  function toggleDone(step) {
    if (doneIds.includes(step.id)) {
      store(doneIds.filter((x) => x !== step.id));
      return;
    }
    const ids = [...doneIds, step.id];
    store(ids);
    const following = [...stage.steps.slice(stage.steps.indexOf(step) + 1), ...stage.steps].find(
      (s) => !ids.includes(s.id),
    );
    setOpen(following?.id ?? null);
    setFocusTarget({ id: following ? `krok-${following.id}-btn` : 'final-title' });
  }
  function reset() {
    if (!window.confirm(ui.confirmReset)) return;
    store([]);
    setOpen(stage.steps[0].id);
  }

  return (
    <>
      <section className="stage-hero wrap" id="uvod" aria-labelledby="stage-title">
        <div>
          <h1 id="stage-title">{typeset(stage.title.join(''))}</h1>
          <p className="level-info">
            {typeset(ui.stage(index + 1))} · {typeset(stage.name)} · {typeset(stage.time)}
          </p>
          <p className="hero-text">{typeset(stage.text)}</p>
        </div>
        <img className="stage-art" src={'/art/' + id + '.webp'} alt="" width="360" height="222" />
      </section>

      <div className="mobile-meter wrap">
        <ProgressBar done={done} total={total} label={ui.progress(done, total)} />
      </div>
      <div className="stage-layout wrap">
        <section aria-labelledby="steps-title">
          <h2 id="steps-title" className="sr-only">
            {typeset(ui.steps)}
          </h2>
          <ol className="steps">
            {stage.steps.map((s, i) => (
              <Step
                key={s.id}
                step={s}
                number={i + 1}
                open={open === s.id}
                done={doneIds.includes(s.id)}
                onToggle={() => setOpen(open === s.id ? null : s.id)}
                onDone={() => toggleDone(s)}
              />
            ))}
          </ol>
          <div className="final" id="zaver">
            <span className="sr-only">{typeset(ui.final)}</span>
            <h2 id="final-title" tabIndex={-1}>
              {typeset(stage.final.title)}
            </h2>
            <p>{typeset(stage.final.text)}</p>
            <h3>{typeset(ui.finalChecks)}</h3>
            <ul className="check-list">
              {stage.final.checks.map((c) => (
                <li key={c}>
                  <Mark kind="check" />
                  <span>{typeset(c)}</span>
                </li>
              ))}
            </ul>
            {next && (
              <a className="btn" href={routes[lang][next.id]}>
                {typeset(ui.next)}: {typeset(next.name)}
              </a>
            )}
          </div>
        </section>

        <aside className="stage-side">
          <div>
            <ProgressBar done={done} total={total} label={ui.progress(done, total)} />
            {done > 0 && (
              <button type="button" className="text-btn" onClick={reset}>
                {typeset(ui.reset)}
              </button>
            )}
            <p className="status" role="status">
              {typeset(notice)}
            </p>
          </div>
          <div>
            <h2>{typeset(ui.outcomes)}</h2>
            <ul className="check-list">
              {stage.outcomes.map((o) => (
                <li key={o}>
                  <Mark kind="check" />
                  <span>{typeset(o)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{typeset(ui.need)}</h2>
            <p>{typeset(stage.need)}</p>
          </div>
          <nav aria-label={ui.more}>
            <h2>{typeset(ui.more)}</h2>
            <ul>
              {stage.more.map(([label, href]) => (
                <li key={href}>
                  <a className="link" href={href}>
                    {typeset(label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={ui.sources}>
            <h2>{typeset(ui.sources)}</h2>
            <ul>
              {stage.sources.map(([label, href]) => (
                <li key={href}>
                  <a className="link" href={href} target="_blank" rel="noopener noreferrer">
                    {typeset(label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
      {children}
    </>
  );
}
