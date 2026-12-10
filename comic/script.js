// Navbar Comic: tasto Stile Classico + Menu Hamburger su mobile
(function () {
  var navbar = document.querySelector('.navbar');
  var navbarInner = document.querySelector('.navbar-inner');
  if (!navbar || !navbarInner) return;

  var page = location.pathname.split('/').pop() || 'index.html';
  var classicPages = ['index.html', 'chi-siamo.html', 'eventi.html', 'mercatino.html', 'contatti.html', 'socio.html', 'evento-natale.html'];
  var targetClassic = classicPages.includes(page) ? '../' + page : '../index.html';

  // 1. Bottone "Stile Classico" per desktop
  var backBtn = document.createElement('a');
  backBtn.href = targetClassic;
  backBtn.className = 'btn btn-yellow mz-desktop-only';
  backBtn.textContent = 'Stile Classico';

  var ctaBtn = navbarInner.querySelector('.btn');
  if (ctaBtn) {
    ctaBtn.classList.add('mz-desktop-only');
    var actionsWrap = document.createElement('div');
    actionsWrap.className = 'mz-desktop-actions';
    navbarInner.insertBefore(actionsWrap, ctaBtn);
    actionsWrap.appendChild(backBtn);
    actionsWrap.appendChild(ctaBtn);
  } else {
    navbarInner.appendChild(backBtn);
  }

  // 2. Bottone Hamburger + Pannello a tendina per mobile
  var burgerBtn = document.createElement('button');
  burgerBtn.type = 'button';
  burgerBtn.className = 'btn btn-yellow mz-burger-btn';
  burgerBtn.setAttribute('aria-label', 'Apri menu');
  burgerBtn.setAttribute('aria-expanded', 'false');
  burgerBtn.innerHTML = '☰ Menu';
  navbarInner.appendChild(burgerBtn);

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
    '<div class="mz-drawer-actions">' +
      '<a href="' + targetClassic + '" class="btn btn-yellow">Stile Classico</a>' +
      '<a href="socio.html" class="btn btn-red">Diventa socio</a>' +
    '</div>';

  navbar.appendChild(drawer);

  burgerBtn.addEventListener('click', function () {
    var isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    burgerBtn.setAttribute('aria-expanded', String(!isOpen));
    burgerBtn.innerHTML = isOpen ? '☰ Menu' : '✕ Chiudi';
  });

  // 3. Stili dedicati per gestire desktop vs mobile senza toccare style.css
  var style = document.createElement('style');
  style.textContent = `
    .mz-desktop-actions { display: flex; align-items: center; gap: 10px; }
    .mz-burger-btn { display: none; }
    .mz-mobile-drawer[hidden] { display: none !important; }

    @media (max-width: 768px) {
      .navbar-inner { display: flex !important; align-items: center !important; justify-content: space-between !important; }
      .nav-links, .nav-mobile, .mz-desktop-actions, .mz-desktop-only { display: none !important; }
      .mz-burger-btn {
        display: inline-flex !important;
        align-items: center;
        gap: 6px;
        padding: 7px 14px !important;
        font-size: 0.95rem !important;
        margin-left: auto;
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
      .mz-drawer-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        padding-top: 4px;
      }
      .mz-drawer-actions .btn {
        width: 100%;
        text-align: center;
        justify-content: center;
      }
    }
  `;
  document.head.appendChild(style);
})();