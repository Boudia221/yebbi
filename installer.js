// Connexion : clavier complet, car un administrateur tape des lettres
(() => {
  const app = document.getElementById('app');
  const clavier = () => app.querySelectorAll('input[type="password"][inputmode]').forEach(c => {
    if (/mot de passe/i.test(c.parentElement.textContent)) c.removeAttribute('inputmode');
  });
  new MutationObserver(clavier).observe(app, { childList: true, subtree: true });
  clavier();
})();
// Bouton « Installer Yebbi » sur l'accueil
(() => {
  if (window.JC || navigator.standalone || matchMedia('(display-mode:standalone)').matches) return;
  const app = document.getElementById('app');
  const iphone = /iPhone|iPad/.test(navigator.userAgent);
  let invite = null, fini = false;
  const poser = () => {
    const repere = app.querySelector('button[data-v="connexion"]');
    if (fini || !repere || document.getElementById('installer')) return;
    const b = document.createElement('button');
    b.id = 'installer';
    b.className = 'y';
    b.textContent = 'Installer Yebbi sur ce téléphone';
    const aide = document.createElement('p');
    aide.className = 'mut';
    aide.hidden = true;
    aide.textContent = iphone
      ? 'Dans Safari, touchez le bouton Partager, puis « Sur l’écran d’accueil ».'
      : 'Dans Chrome, touchez le menu ⋮ en haut à droite, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».';
    b.onclick = async e => {
      e.stopPropagation();
      if (!invite) { aide.hidden = false; return; }
      const i = invite;
      invite = null;
      await i.prompt();
    };
    repere.after(b, aide);
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; });
  addEventListener('appinstalled', () => {
    fini = true;
    const b = document.getElementById('installer');
    if (b) { b.nextElementSibling.remove(); b.remove(); }
  });
  new MutationObserver(poser).observe(app, { childList: true, subtree: true });
  poser();
})();
