// Every page of the site in both languages. Each HTML file names its page in <html data-page>.
export const routes = {
  cs: { home: '/', beginner: '/zacatecnik/', advanced: '/pokrocily/', master: '/master/', tools: '/nastroje/', catalog: '/repozitare/' },
  en: { home: '/en/', beginner: '/en/beginner/', advanced: '/en/advanced/', master: '/en/master/', tools: '/en/tools/', catalog: '/en/repositories/' },
};

// Sections that used to live on the one-page home. Old links such as /#techniky still have to work.
const movedSections = {
  trenink: 'beginner', chyby: 'beginner',
  techniky: 'advanced', workflow: 'advanced', profese: 'advanced',
  agenti: 'master', smycka: 'master',
  ukoly: 'tools', modely: 'tools', builder: 'tools', knihovna: 'tools', sablony: 'tools', slovnik: 'tools', faq: 'tools',
};

export function movedTo(hash, lang) {
  const id = hash.replace(/^#/, '');
  return Object.hasOwn(movedSections, id) ? `${routes[lang][movedSections[id]]}#${id}` : null;
}
