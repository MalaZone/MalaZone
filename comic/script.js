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
// Bottone automatico nella navbar per tornare allo stile classico + fix layout mobile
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
  backBtn.style.whiteSpace = 'nowrap';

  var ctaBtn = navbarInner.querySelector('.btn');
  if (ctaBtn) {
    ctaBtn.style.whiteSpace = 'nowrap';

    var actionsWrap = document.createElement('div');
    actionsWrap.style.display = 'flex';
    actionsWrap.style.alignItems = 'center';
    actionsWrap.style.gap = isMobile ? '6px' : '10px';
    actionsWrap.style.flexShrink = '0';

    if (isMobile) {
      backBtn.style.padding = '5px 8px';
      backBtn.style.fontSize = '0.78rem';
      ctaBtn.style.padding = '5px 8px';
      ctaBtn.style.fontSize = '0.78rem';
      var logoImg = navbarInner.querySelector('.logo img');
      if (logoImg) {
        logoImg.style.height = '34px';
        logoImg.style.width = 'auto';
      }
    }

    navbarInner.insertBefore(actionsWrap, ctaBtn);
    actionsWrap.appendChild(backBtn);
    actionsWrap.appendChild(ctaBtn);
  } else {
    navbarInner.appendChild(backBtn);
  }
var navMobile = document.querySelector('.nav-mobile');
  if (navMobile && isMobile) {
    navMobile.style.display = 'flex';
    navMobile.style.justifyContent = 'center';
    navMobile.style.flexWrap = 'nowrap';
    navMobile.style.overflowX = 'auto';
    navMobile.style.whiteSpace = 'nowrap';
    navMobile.style.gap = '6px';
    navMobile.style.padding = '8px 12px';
    navMobile.style.scrollbarWidth = 'none';
    navMobile.querySelectorAll('a').forEach(function (a) {
      a.style.flexShrink = '0';
      a.style.fontSize = '0.78rem';
      a.style.padding = '5px 9px';
    });
  }
})();