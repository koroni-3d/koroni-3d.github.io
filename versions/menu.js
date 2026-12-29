'use strict';
// A link in the website shell keeps the published 08 game bundle and save state intact.
(() => {
  const panel = document.getElementById('panel');
  if (!panel) return;
  function showVersions() {
    if (!panel.matches('.help, .error') || panel.querySelector('#versionNotes')) return;
    const body = panel.querySelector('.body');
    if (!body) return;
    const languages = body.querySelector('.languages');
    const active = languages?.querySelector('[aria-pressed="true"][lang]');
    const lang = (active?.lang || document.documentElement.lang) === 'de' ? 'de' : 'el';
    const link = document.createElement('a');
    link.id = 'versionNotes';
    link.className = 'action outline';
    link.href = 'versions/?lang=' + lang + '&info=09.3';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = lang === 'de' ? 'Versionen und Änderungen' : 'Εκδόσεις και αλλαγές';
    link.setAttribute('aria-label', link.textContent +
      (lang === 'de' ? ' (neuer Tab)' : ' (νέα καρτέλα)'));
    const actions = document.createElement('div');
    actions.className = 'cta';
    actions.append(link);
    if (languages) languages.after(actions);
    else body.append(actions);
  }
  // 08 replaces the dialog body on language changes and menu navigation.
  new MutationObserver(showVersions).observe(panel, {childList:true});
  showVersions();
})();
