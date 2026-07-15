document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const xpCounter = document.getElementById('xp-counter');
  if (xpCounter) {
    const state = window.__islandState || {};
    const xp = state.xp || 0;
    xpCounter.textContent = `${xp} XP`;
  }

  const badgeCounter = document.getElementById('badge-counter');
  if (badgeCounter) {
    const state = window.__islandState || {};
    const badges = state.badges || [];
    badgeCounter.textContent = `${badges.length} badge${badges.length === 1 ? '' : 's'}`;
  }
});
