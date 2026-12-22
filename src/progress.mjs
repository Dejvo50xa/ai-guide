// Finished steps per stage, kept only in this browser. Step ids are the same in both languages.
const KEY = 'promptujai.progress.v1';

export function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (!data || typeof data !== 'object') return {};
    return Object.fromEntries(Object.entries(data).filter(([, ids]) => Array.isArray(ids)));
  } catch { return {}; }
}

export function saveProgress(progress) {
  try { localStorage.setItem(KEY, JSON.stringify(progress)); return true; } catch { return false; }
}

// Counts only steps that still exist, so a renamed step can't push the total over 100 %.
export const countDone = (stage, progress) => stage.steps.filter(s => progress[stage.id]?.includes(s.id)).length;

// The recommended stage is the first one with a skill the visitor hasn't ticked.
export function recommendStage(skills, checked) {
  return skills.find(s => !checked.includes(s.id))?.stage ?? null;
}
