// Feedback "Invio in corso..." sui form (Contatti, Diventa Socio, ecc.)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('form').forEach(function (form) {
    if (form.id === 'form-nuova-carta') return; // gestito a parte su mercatino.html
    form.addEventListener('submit', function () {
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Invio in corso…';
      }
    });
  });
});

// Navbar Comic: tasto Stile Classico sempre visibile + Menu Hamburger compatto su mobile
(function () {
  var navbar = document.querySelector('.navbar');
  var navbarInner = document.querySelector('.navbar-inner');
  if (!navbar || !navbarInner) return;

  var page = location.pathname.split('/').pop() || 'index.html';
  var classicPages = ['index.html', 'chi-siamo.html', 'eventi.html', 'mercatino.html', 'contatti.html', 'socio.html', 'evento-natale.html'];
  var targetClassic = classicPages.includes(page) ? '../' + page : '../index.html';

  // 1. Bottone "Stile Classico" per desktop
  var backBtnDesktop = document.createElement('a');
  backBtnDesktop.href = targetClassic;
  backBtnDesktop.className = 'btn btn-yellow mz-desktop-only';
  backBtnDesktop.textContent = 'Stile Classico';

  var ctaBtn = navbarInner.querySelector('.btn');
  if (ctaBtn) {
    ctaBtn.classList.add('mz-desktop-only');
    var actionsWrap = document.createElement('div');
    actionsWrap.className = 'mz-desktop-actions';
    navbarInner.insertBefore(actionsWrap, ctaBtn);
    actionsWrap.appendChild(backBtnDesktop);
    actionsWrap.appendChild(ctaBtn);
  } else {
    navbarInner.appendChild(backBtnDesktop);
  }

  // 2. Controlli mobile: tasto "Classico" + icona Hamburger affiancati a destra
  var mobileControls = document.createElement('div');
  mobileControls.className = 'mz-mobile-controls';

  var backBtnMobile = document.createElement('a');
  backBtnMobile.href = targetClassic;
  backBtnMobile.className = 'btn btn-yellow mz-mobile-style-btn';
  backBtnMobile.textContent = 'Classico';

  var burgerBtn = document.createElement('button');
  burgerBtn.type = 'button';
  burgerBtn.className = 'btn btn-white mz-burger-btn';
  burgerBtn.setAttribute('aria-label', 'Apri menu');
  burgerBtn.setAttribute('aria-expanded', 'false');
  burgerBtn.textContent = '☰';

  mobileControls.appendChild(backBtnMobile);
  mobileControls.appendChild(burgerBtn);
  navbarInner.appendChild(mobileControls);

  // 3. Pannello a tendina mobile (voci + Diventa socio)
  var navMobile = document.querySelector('.nav-mobile');
  var drawer = document.createElement('div');
  drawer.className = 'mz-mobile-drawer';
  drawer.hidden = true;

  var linksHtml = '';
  if (navMobile) {
    navMobile.querySelectorAll('a').forEach(function (a) {
      var isActive = a.classList.contains('active') ? ' active' : '';
      linksHtml += '<a href="' + a.getAttribute('href') + '" class="mz-drawer-link' + isActive + '">' + a.textContent + '</a>';
    });
  }

  drawer.innerHTML =
    '<div class="mz-drawer-links">' + linksHtml + '</div>' +
    '<a href="socio.html" class="btn btn-red mz-drawer-cta">Diventa socio</a>';

  navbar.appendChild(drawer);

  burgerBtn.addEventListener('click', function () {
    var isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    burgerBtn.setAttribute('aria-expanded', String(!isOpen));
    burgerBtn.textContent = isOpen ? '☰' : '✕';
  });

  // 4. Stili desktop vs mobile
  var style = document.createElement('style');
  style.textContent = `
    .mz-desktop-actions { display: flex; align-items: center; gap: 10px; }
    .mz-mobile-controls { display: none; }
    .mz-mobile-drawer[hidden] { display: none !important; }

    @media (max-width: 768px) {
      .navbar-inner {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 8px;
      }
      .nav-links, .nav-mobile, .mz-desktop-actions, .mz-desktop-only { display: none !important; }
      .mz-mobile-controls {
        display: flex !important;
        align-items: center;
        gap: 8px;
        margin-left: auto;
        flex-shrink: 0;
      }
      .mz-mobile-style-btn {
        padding: 6px 12px !important;
        font-size: 0.9rem !important;
        white-space: nowrap;
      }
      .mz-burger-btn {
        padding: 6px 11px !important;
        font-size: 1.05rem !important;
        line-height: 1;
      }
      .mz-mobile-drawer {
        display: flex;
        flex-direction: column;
        gap: 12px;
        background: #fdf3c8;
        border-top: 3px solid #111;
        padding: 16px;
      }
      .mz-drawer-links {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .mz-drawer-link {
        display: block;
        background: #fff;
        color: #111;
        border: 2.5px solid #111;
        border-radius: 12px;
        box-shadow: 3px 3px 0 #111;
        padding: 10px 14px;
        font-weight: 800;
        text-decoration: none;
        text-transform: uppercase;
        font-size: 0.9rem;
      }
      .mz-drawer-link.active {
        background: #f9bb0b;
      }
      .mz-drawer-cta {
        width: 100%;
        text-align: center;
        justify-content: center;
      }
    }
  `;
  document.head.appendChild(style);
})();