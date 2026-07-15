const missionData = [
  {
    id: 1,
    title: 'Osserva il giardino a terrazze',
    where: 'Isola Bella',
    what: 'Trova una terrazza che offra una vista sul lago.',
    why: 'Per capire come il paesaggio fosse progettato come teatro.',
    curiosity: 'Le terrazze furono create per trasformare la natura in spettacolo.',
    points: 20
  },
  {
    id: 2,
    title: 'Scopri la flora rara',
    where: 'Isola Madre',
    what: 'Individua una pianta esotica tra le collezioni del giardino.',
    why: 'Per riconoscere il valore scientifico e decorativo dei giardini.',
    curiosity: 'Le collezioni botaniche erano un simbolo di cultura e prestigio.',
    points: 20
  },
  {
    id: 3,
    title: 'Segui il ritmo delle barche',
    where: 'Isola dei Pescatori',
    what: 'Osserva il movimento delle barche e delle reti.',
    why: 'Per capire il rapporto quotidiano tra uomo e lago.',
    curiosity: 'Le barche sono parte dell’identità visiva dell’isola.',
    points: 20
  },
  {
    id: 4,
    title: 'Trova il simbolo del potere',
    where: 'Storia',
    what: 'Riconosci il ruolo della famiglia Borromeo nelle isole.',
    why: 'Per collegare architettura e potere.',
    curiosity: 'I Borromeo trasformarono il paesaggio in un manifesto di influenza.',
    points: 25
  }
];

function renderMissions() {
  const container = document.getElementById('missions-container');
  if (!container) return;
  const state = window.__islandStorage?.loadState?.() || { completedMissions: [] };
  const completed = new Set(state.completedMissions || []);

  container.innerHTML = missionData.map((mission) => {
    const checked = completed.has(mission.id) ? 'checked' : '';
    return `
      <article class="card">
        <div class="info-pill">⭐ ${mission.points} XP</div>
        <h3>${mission.title}</h3>
        <p><strong>Cosa cercare:</strong> ${mission.what}</p>
        <p><strong>Dove:</strong> ${mission.where}</p>
        <p><strong>Perché:</strong> ${mission.why}</p>
        <p><strong>Curiosità:</strong> ${mission.curiosity}</p>
        <label>
          <input type="checkbox" data-id="${mission.id}" ${checked} />
          Completa la missione
        </label>
      </article>
    `;
  }).join('');

  container.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.addEventListener('change', (event) => {
      const id = Number(event.target.dataset.id);
      const next = window.__islandStorage?.loadState?.() || { completedMissions: [] };
      const completedMissions = new Set(next.completedMissions || []);

      if (event.target.checked) {
        completedMissions.add(id);
        next.xp = (next.xp || 0) + (missionData.find((item) => item.id === id)?.points || 0);
      } else {
        completedMissions.delete(id);
      }
      const updated = window.__islandStorage?.updateState?.({ completedMissions: Array.from(completedMissions), xp: next.xp });
      window.__islandState = updated;
      renderMissions();
    });
  });
}

document.addEventListener('DOMContentLoaded', renderMissions);
