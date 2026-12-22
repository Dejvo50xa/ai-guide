import SiteNav, { Footer } from './SiteNav.jsx';
import { ModelExplorer, Workflows } from './Explore.jsx';
import { StudioProvider, TaskLauncher, PromptStudio } from './Studio.jsx';
import { Paths, Techniques, Mistakes, Practice, Agents, Templates, Glossary, Faq } from './Learn.jsx';
import { Home, StagePage } from './Stages.jsx';
import { useContent } from './i18n.jsx';

function ToolsPage() {
  const { toolsPage } = useContent();
  return (
    <>
      <section className="stage-hero wrap" id="uvod" aria-labelledby="tools-title">
        <span className="kicker">{toolsPage.kicker}</span>
        <h1 id="tools-title">{toolsPage.title[0]}<em>{toolsPage.title[1]}</em></h1>
        <p className="hero-text">{toolsPage.text}</p>
        <nav className="chips" aria-label={toolsPage.title.join('')}>
          {toolsPage.links.map(([label, href]) => <a className="chip chip-link" key={href} href={href}>{label}</a>)}
        </nav>
      </section>
      <TaskLauncher />
      <PromptStudio />
      <ModelExplorer />
      <Templates />
      <Glossary />
      <Faq />
    </>
  );
}

const pages = {
  home: () => <Home />,
  beginner: () => <StagePage id="beginner"><Practice /><Mistakes /></StagePage>,
  advanced: () => <StagePage id="advanced"><Techniques /><Workflows /><Paths /></StagePage>,
  master: () => <StagePage id="master"><Agents /></StagePage>,
  tools: () => <ToolsPage />,
};

export default function App() {
  const { nav } = useContent();
  const page = document.documentElement.dataset.page;
  return (
    <StudioProvider>
      <a className="skip-link" href="#main">{nav.skip}</a>
      <SiteNav page={page} />
      <main id="main">{pages[page]()}</main>
      <Footer />
    </StudioProvider>
  );
}
