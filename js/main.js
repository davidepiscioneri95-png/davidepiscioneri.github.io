// ============================================================
// main.js - piccolo script per il menu su smartphone
// ============================================================
// Su mobile, quando clicchi una voce del menu la pagina scorre
// alla sezione, ma il menu resterebbe aperto. Questo script lo chiude.

// Aspetta che la pagina sia caricata
document.addEventListener('DOMContentLoaded', function () {
  // Il blocco del menu che si apre/chiude
  const menu = document.getElementById('menu');
  if (!menu) return;

  // Tutti i link dentro il menu
  const link = menu.querySelectorAll('a');

  link.forEach(function (voce) {
    voce.addEventListener('click', function () {
      // Se il menu è aperto (classe "show" di Bootstrap), lo chiudiamo
      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
