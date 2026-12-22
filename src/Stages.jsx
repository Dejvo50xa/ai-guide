import { useEffect, useState } from 'react';
import { ExampleCard, Mark } from './Explore.jsx';
import { CopyButton } from './Learn.jsx';
import { useContent } from './i18n.jsx';
import { countDone, loadProgress, recommendStage, saveProgress } from './progress.mjs';
import { routes } from './routes.mjs';

function ProgressBar({ done, total, label }) {
  return (
    <div className="progress">
      <span>{label}</span>
      <span className="progress-track" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></span>
    </div>
  );
}

function Quiz() {
  const { home, stages, lang } = useContent();
  const { quiz } = home;
  const [checked, setChecked] = useState([]);
  const stage = stages.find(s => s.id === recommendStage(quiz.skills, checked));
  const toggle = id => setChecked(checked.includes(id) ? checked.filter(x => x !== id) : [...checked, id]);
  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title">{quiz.title}</h2>
      <p>{quiz.text}</p>
      <div className="quiz-list">
        {quiz.skills.map(s => <label key={s.id}><input type="checkbox" checked={checked.includes(s.id)} onChange={() => toggle(s.id)} /><span>{s.label}</span></label>)}
      </div>
      <div className="quiz-result" role="status">
        {stage
          ? <><span>{quiz.result}: <strong>{stage.name}</strong></span><a className="btn btn-small" href={routes[lang][stage.id]}>{quiz.open} <Mark kind="arrow" /></a></>
          : <><span>{quiz.allDone}</span><a className="btn btn-small" href={routes[lang].catalog}>{quiz.allDoneLink}</a></>}
      </div>
    </section>
  );
}

export function Home() {
  const { home, stages, stageUi: ui, lang } = useContent();
  const [progress] = useState(loadProgress);
  return (
    <>
      <section className="hero wrap" id="uvod" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="kicker">{home.kicker}</span>
          <h1 id="hero-title">{home.title[0]}<br />{home.title[1]}<em>{home.title[2]}</em></h1>
          <p className="hero-text">{home.text}</p>
          <div className="hero-actions">
            <a className="btn" href="#cesta">{home.primary} <Mark kind="arrow" /></a>
            <a className="btn btn-secondary" href={routes[lang].tools}>{home.secondary}</a>
          </div>
        </div>
        <Quiz />
      </section>

      <section className="section band" id="cesta" aria-labelledby="cesta-title">
        <div className="wrap">
          <div className="section-head"><div><h2 id="cesta-title">{home.stagesTitle}</h2><p>{home.stagesText}</p></div></div>
          <ol className="grid cols-3 stage-cards">
            {stages.map((s, i) => {
              const done = countDone(s, progress), total = s.steps.length;
              return (
                <li className="card stage-card" key={s.id}>
                  <span className="kicker">{ui.stage(i + 1)} · {s.time}</span>
                  <h3>{s.name}</h3>
                  <p>{s.forWhom}</p>
                  <h4>{ui.outcomes}</h4>
                  <ul className="check-list">{s.outcomes.map(o => <li key={o}><Mark kind="check" /><span>{o}</span></li>)}</ul>
                  <ProgressBar done={done} total={total} label={ui.progress(done, total)} />
                  <a className="btn" href={routes[lang][s.id]} aria-label={`${done === total ? ui.review : done ? ui.resume : ui.start}: ${s.name}`}>{done === total ? ui.review : done ? ui.resume : ui.start} <Mark kind="arrow" /></a>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="facts-title">
        <div className="section-head"><div><h2 id="facts-title">{home.factsTitle}</h2></div></div>
        <div className="grid cols-3">
          {home.facts.map(f => (
            <article className="fact" key={f.url}>
              <strong>{f.value}</strong>
              <p>{f.text}</p>
              <a className="link" href={f.url} target="_blank" rel="noopener noreferrer">{f.source} ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section band" aria-labelledby="home-tools-title">
        <div className="wrap">
          <div className="section-head"><div><h2 id="home-tools-title">{home.tools.title}</h2></div></div>
          <div className="grid cols-4">
            {home.tools.items.map(t => <a className="card clickable tool-link" key={t.href} href={t.href}><h3>{t.name}</h3><p>{t.text}</p></a>)}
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
        <button type="button" id={`krok-${step.id}-btn`} aria-expanded={open} aria-controls={`krok-${step.id}-body`} onClick={onToggle}>
          <span className="step-num" aria-hidden="true">{done ? '✓' : number}</span>
          <span className="step-title">{step.title}</span>
          <span className="step-time">{done ? ui.finished : step.time}</span>
        </button>
      </h3>
      <div className="step-body" id={`krok-${step.id}-body`} hidden={!open}>
        <p className="step-text">{step.text}</p>
        {step.example && <ExampleCard />}
        <div>
          <h4>{ui.tasks}</h4>
          <ol className="step-tasks">{step.tasks.map(t => <li key={t}>{t}</li>)}</ol>
        </div>
        {step.prompt && (
          <div>
            <div className="label"><span>{ui.prompt} <span className="label-hint">{step.prompt.includes('[') ? ui.promptHint : ''}</span></span><CopyButton text={step.prompt} labels={templates} /></div>
            <pre className="prompt-box">{step.prompt}</pre>
          </div>
        )}
        {step.note && <p className="note">{step.note}</p>}
        <div className="step-done">
          <p><strong>{ui.doneWhen}</strong> {step.done}</p>
          <button type="button" className={'btn' + (done ? ' btn-secondary' : '')} onClick={onDone}>{done ? ui.unfinish : ui.finish}</button>
        </div>
      </div>
    </li>
  );
}

export function StagePage({ id, children }) {
  const { stages, stageUi: ui, lang } = useContent();
  const index = stages.findIndex(s => s.id === id);
  const stage = stages[index];
  const next = stages[index + 1];
  const [progress, setProgress] = useState(loadProgress);
  const [notice, setNotice] = useState('');
  const doneIds = progress[id] || [];
  const done = countDone(stage, progress), total = stage.steps.length;
  // Open the step named in the address, otherwise the first unfinished one.
  const [open, setOpen] = useState(() => {
    const linked = stage.steps.find(s => location.hash === '#krok-' + s.id);
    return (linked || stage.steps.find(s => !doneIds.includes(s.id)))?.id ?? null;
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
    if (doneIds.includes(step.id)) { store(doneIds.filter(x => x !== step.id)); return; }
    const ids = [...doneIds, step.id];
    store(ids);
    const following = [...stage.steps.slice(stage.steps.indexOf(step) + 1), ...stage.steps].find(s => !ids.includes(s.id));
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
        <span className="kicker">{ui.stage(index + 1)} · {stage.name} · {stage.time}</span>
        <h1 id="stage-title">{stage.title[0]}<em>{stage.title[1]}</em></h1>
        <p className="hero-text">{stage.text}</p>
      </section>

      <div className="stage-layout wrap">
        <section aria-labelledby="steps-title">
          <h2 id="steps-title" className="sr-only">{ui.steps}</h2>
          <ol className="steps">
            {stage.steps.map((s, i) => (
              <Step key={s.id} step={s} number={i + 1} open={open === s.id} done={doneIds.includes(s.id)}
                onToggle={() => setOpen(open === s.id ? null : s.id)} onDone={() => toggleDone(s)} />
            ))}
          </ol>
          <div className="final" id="zaver">
            <span className="kicker">{ui.final}</span>
            <h2 id="final-title" tabIndex={-1}>{stage.final.title}</h2>
            <p>{stage.final.text}</p>
            <h3>{ui.finalChecks}</h3>
            <ul className="check-list">{stage.final.checks.map(c => <li key={c}><Mark kind="check" /><span>{c}</span></li>)}</ul>
            {next && <a className="btn" href={routes[lang][next.id]}>{ui.next}: {next.name} <Mark kind="arrow" /></a>}
          </div>
        </section>

        <aside className="stage-side">
          <div>
            <ProgressBar done={done} total={total} label={ui.progress(done, total)} />
            {done > 0 && <button type="button" className="text-btn" onClick={reset}>{ui.reset}</button>}
            <p className="status" role="status">{notice}</p>
          </div>
          <div><h2>{ui.outcomes}</h2><ul className="check-list">{stage.outcomes.map(o => <li key={o}><Mark kind="check" /><span>{o}</span></li>)}</ul></div>
          <div><h2>{ui.need}</h2><p>{stage.need}</p></div>
          <nav aria-label={ui.more}><h2>{ui.more}</h2><ul>{stage.more.map(([label, href]) => <li key={href}><a className="link" href={href}>{label}</a></li>)}</ul></nav>
          <nav aria-label={ui.sources}><h2>{ui.sources}</h2><ul>{stage.sources.map(([label, href]) => <li key={href}><a className="link" href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>)}</ul></nav>
        </aside>
      </div>
      {children}
    </>
  );
}
