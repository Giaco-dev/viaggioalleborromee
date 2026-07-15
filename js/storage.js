(function(){
  const STORAGE_KEY = 'borromee-state';
  const defaults = {
    xp: 0,
    level: 1,
    badges: [],
    completedMissions: [],
    completedQuiz: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
    } catch (error) {
      return { ...defaults };
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function updateState(patch) {
    const state = loadState();
    const nextState = { ...state, ...patch };
    saveState(nextState);
    return nextState;
  }

  window.__islandState = loadState();
  window.__islandStorage = { loadState, saveState, updateState };
})();
