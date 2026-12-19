function activateRenalTab(target) {
  const tab = document.querySelector('.renal-tab[data-tab="' + target + '"]');
  const panel = document.getElementById(target);
  if (!tab || !panel) return;
  document.querySelectorAll('.renal-tab').forEach(item => {
    const active = item === tab;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.renal-panel').forEach(item => {
    const active = item.id === target;
    item.classList.toggle('active', active);
    item.hidden = !active;
  });
}

document.querySelectorAll('.renal-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    activateRenalTab(target);
    if (window.location.hash !== '#' + target) {
      window.history.replaceState(null, '', '#' + target);
    }
  });
});

function activateTabFromHash() {
  const target = window.location.hash.slice(1);
  if (['nefrotico', 'nefritico', 'suh'].includes(target)) {
    activateRenalTab(target);
  }
}

activateTabFromHash();
window.addEventListener('hashchange', activateTabFromHash);
