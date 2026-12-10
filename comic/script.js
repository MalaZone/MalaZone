// Mala Zone — logica statica: navigazione attiva, form contatti
(function () {
  // Voce attiva in navbar, in base alla pagina corrente
  var page = (location.pathname.split('/').pop() || 'index.html').split('?')[0].split('#')[0];
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
    else a.classList.remove('active');
  });

  // Form contatti: versione statica, nessun invio reale
  var contactForm = document.getElementById('form-contatti');
  // Mostra conferma se si torna da FormSubmit (?inviato=1)
  if (new URLSearchParams(window.location.search).get('inviato') === '1') {
    var ok = document.getElementById('contatti-ok');
    if (ok) {
      ok.hidden = false;
      ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // Mercatino: gestito da Firebase (modulo inline in mercatino.html), non da localStorage.
})();
var form = document.querySelector('form[action*="formsubmit.co"]');
if (form) {
  form.addEventListener('submit', function () {
    var btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Invio in corso...';
    }
  });
}
// Bottone automatico nella navbar per tornare allo stile classico
// Bottone automatico nella navbar per tornare allo stile classico
(function () {
  var navbarInner = document.querySelector('.navbar-inner');
  if (!navbarInner) return;

  var page = location.pathname.split('/').pop() || 'index.html';
  var classicPages = ['index.html', 'chi-siamo.html', 'eventi.html', 'mercatino.html', 'contatti.html', 'socio.html', 'evento-natale.html'];
  var targetClassic = classicPages.includes(page) ? '../' + page : '../index.html';

  var isMobile = window.innerWidth <= 640;
  var backBtn = document.createElement('a');
  backBtn.href = targetClassic;
  backBtn.className = 'btn btn-yellow';
  backBtn.textContent = isMobile ? 'Classico' : 'Stile Classico';
  backBtn.style.marginLeft = '6px';
  if (isMobile) {
    backBtn.style.padding = '6px 10px';
    backBtn.style.fontSize = '0.85rem';
    backBtn.style.whiteSpace = 'nowrap';
  }

  var ctaBtn = navbarInner.querySelector('.btn');
  if (ctaBtn) {
    if (isMobile) {
      ctaBtn.style.padding = '6px 10px';
      ctaBtn.style.fontSize = '0.85rem';
      ctaBtn.style.whiteSpace = 'nowrap';
    }
    navbarInner.insertBefore(backBtn, ctaBtn);
  } else {
    navbarInner.appendChild(backBtn);
  }
})()();