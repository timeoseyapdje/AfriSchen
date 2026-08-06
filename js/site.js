const LANG_KEY = 'as-lang';

const icons = {
  messageCircle: '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  mapPin: '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  share: '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"/></svg>',
  image: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
  instagramStitch: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.8" stroke-width="1.6" stroke-dasharray="2 2.6"/><rect x="8" y="8" width="8" height="8" rx="2.6" stroke-width="1.5"/><circle cx="12" cy="12" r="2.1" stroke-width="1.5"/><circle cx="15" cy="9" r="0.55" fill="currentColor" stroke="none"/></svg>',
  facebookStitch: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round"><circle cx="12" cy="12" r="8.8" stroke-width="1.6" stroke-dasharray="2 2.6"/><path stroke-width="1.3" d="M14.9 6.6h-2.1c-1.7 0-2.7 1.1-2.7 2.9V11H8.5v2.3h1.6V17.4h2.6V13.3h2.4l.3-2.3H12.7V9.7c0-.6.3-.9 1-.9h1.2Z"/></svg>',
  whatsappStitch: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="1.6" stroke-dasharray="2 2.4" d="M12 3.5a8.3 8.3 0 0 0-7.2 12.4L3.5 20.5l4.8-1.3A8.3 8.3 0 1 0 12 3.5Z"/><path stroke-width="1.5" d="M8.7 8.3c.2 1.7.9 3.3 2.1 4.5 1.2 1.2 2.8 1.9 4.5 2.1"/><circle cx="8.6" cy="8.1" r="0.55" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15" r="0.55" fill="currentColor" stroke="none"/></svg>',
  chevronLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>'
};

function initCarousel(root) {
  if (!root) return;
  const track = root.querySelector('.carousel-track');
  const slides = root.querySelectorAll('.carousel-slide');
  const dots = root.querySelectorAll('.carousel-dot');
  const prevBtn = root.querySelector('[data-dir="-1"]');
  const nextBtn = root.querySelector('[data-dir="1"]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let timer = null;

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle('is-active', di === index));
  }

  function resetTimer() {
    clearInterval(timer);
    if (!reduceMotion) timer = setInterval(() => go(index + 1), 5000);
  }

  prevBtn?.addEventListener('click', () => { go(index - 1); resetTimer(); });
  nextBtn?.addEventListener('click', () => { go(index + 1); resetTimer(); });
  dots.forEach(d => d.addEventListener('click', () => { go(+d.dataset.index); resetTimer(); }));
  root.addEventListener('mouseenter', () => clearInterval(timer));
  root.addEventListener('mouseleave', resetTimer);

  go(0);
  resetTimer();
}

function getLang() {
  const saved = localStorage.getItem(LANG_KEY);
  return saved === 'fr' || saved === 'en' ? saved : 'fr';
}

function placeholder(label, aspect) {
  return `<div class="img-placeholder" style="width:100%;aspect-ratio:${aspect}">${icons.image}<span>${label}</span></div>`;
}

function renderNav(current, lang) {
  const dict = translations[lang];
  const t = dict.nav;
  const pages = { home: 'index.html', services: 'services.html', gallery: 'galerie.html', contact: 'contact.html' };
  const el = document.getElementById('nav');
  el.innerHTML = `
    <nav class="nav">
      <a href="index.html" class="nav-brand">${dict.brand}</a>
      <div class="nav-links">
        <a href="index.html" ${current === 'home' ? "aria-current='page'" : ''}>${t.home}</a>
        <a href="services.html" ${current === 'services' ? "aria-current='page'" : ''}>${t.services}</a>
        <a href="galerie.html" ${current === 'gallery' ? "aria-current='page'" : ''}>${t.gallery}</a>
        <a href="contact.html" ${current === 'contact' ? "aria-current='page'" : ''}>${t.contact}</a>
        <button type="button" class="btn btn-secondary" id="lang-toggle" aria-label="Changer de langue" style="min-width:44px">${lang === 'fr' ? 'EN' : 'FR'}</button>
        <a href="contact.html" class="btn btn-primary">${t.cta}</a>
      </div>
    </nav>`;
  document.getElementById('lang-toggle').addEventListener('click', () => {
    const next = getLang() === 'fr' ? 'en' : 'fr';
    localStorage.setItem(LANG_KEY, next);
    location.reload();
  });
}

function renderFooter(lang) {
  const dict = translations[lang];
  const t = dict.footer;
  const year = new Date().getFullYear();
  const el = document.getElementById('footer');
  el.innerHTML = `
    <footer style="padding:44px clamp(20px,5vw,64px) 32px;display:flex;flex-wrap:wrap;gap:28px;justify-content:space-between;border-top:1px solid var(--color-divider)">
      <div style="max-width:340px">
        <div class="nav-brand" style="margin-bottom:8px">${dict.brand}</div>
        <p style="font-size:13.5px;line-height:1.6;color:color-mix(in srgb, var(--color-text) 70%, transparent);margin:0">${t.tagline}</p>
      </div>
      <div style="display:flex;gap:40px;flex-wrap:wrap">
        <div style="font-size:13px;line-height:1.9">
          <div style="font-weight:600;color:color-mix(in srgb, var(--color-text) 60%, transparent);text-transform:uppercase;letter-spacing:0.06em;font-size:11px;margin-bottom:6px">${t.address}</div>
          <div>${t.hours}</div>
        </div>
        <div style="font-size:13px;line-height:1.9">
          <div style="font-weight:600;color:color-mix(in srgb, var(--color-text) 60%, transparent);text-transform:uppercase;letter-spacing:0.06em;font-size:11px;margin-bottom:8px">${t.whatsapp}</div>
          <div style="display:flex;gap:10px">
            <a href="https://wa.me/237677123456" target="_blank" rel="noopener" class="stitch-badge" aria-label="WhatsApp" title="WhatsApp">${icons.whatsappStitch}</a>
            <a href="https://instagram.com" target="_blank" rel="noopener" class="stitch-badge" aria-label="Instagram" title="Instagram">${icons.instagramStitch}</a>
            <a href="https://facebook.com" target="_blank" rel="noopener" class="stitch-badge" aria-label="Facebook" title="Facebook">${icons.facebookStitch}</a>
          </div>
        </div>
      </div>
      <div style="width:100%;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;background:var(--color-surface);border-radius:24px;padding:20px 24px">
        <div>
          <div class="card-title" style="font-size:15px;margin-bottom:2px">${t.newsletterTitle}</div>
          <div style="font-size:12.5px;color:color-mix(in srgb, var(--color-text) 70%, transparent)">${t.newsletterSub}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input class="input" type="email" placeholder="${t.newsletterPlaceholder}" style="min-width:220px">
          <button type="button" class="btn btn-primary">${t.newsletterCta}</button>
        </div>
      </div>
      <div style="width:100%;font-size:11.5px;color:color-mix(in srgb, var(--color-text) 50%, transparent);margin-top:8px">© ${year} ${dict.brand} — ${t.rights}</div>
    </footer>`;
}

function initShell(current) {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = document.title.replace('Atelier Aïda', translations[lang].brand);
  renderNav(current, lang);
  renderFooter(lang);
  return { lang, dict: translations[lang] };
}

function renderHome() {
  const { dict } = initShell('home');
  const t = dict.home;
  const bgs = ['var(--color-accent-100)', 'var(--color-accent-2-100)', 'var(--color-accent-200)', 'var(--color-accent-2-200)'];
  const fgs = ['var(--color-accent-700)', 'var(--color-accent-2-700)', 'var(--color-accent-700)', 'var(--color-accent-2-700)'];

  document.getElementById('content').innerHTML = `
    <section style="position:relative;padding:64px 0 48px;overflow:visible">
      <div style="position:absolute;right:-120px;top:-60px;width:320px;height:320px;border-radius:50%;background:var(--color-accent-2-200);z-index:-1"></div>
      <span style="display:block;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-accent-700);margin-bottom:16px">${t.kicker}</span>
      <h1 style="font-size:clamp(38px,5.6vw,68px);margin:0;max-width:16ch">
        <span style="display:block">${t.heroLine1}</span>
        <span style="display:block">${t.heroLine2}</span>
      </h1>
      <p style="font-size:17px;line-height:1.65;max-width:56ch;margin:24px 0 0;color:color-mix(in srgb, var(--color-text) 82%, transparent)">${t.heroSub}</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px">
        <a href="contact.html" class="btn btn-primary" style="height:44px;padding-inline:22px">${t.ctaPrimary}</a>
        <a href="galerie.html" class="btn btn-ghost" style="height:44px">${t.ctaGhost}</a>
      </div>
    </section>

    <section class="grid-4" style="padding:32px 0 56px">
      ${t.stats.map((s, i) => `
        <div style="background:${bgs[i]};border-radius:28px;padding:26px 20px;text-align:center">
          <div style="font-family:var(--font-heading);font-size:clamp(28px,3vw,38px);color:${fgs[i]}">${s.num}</div>
          <div style="font-size:12.5px;margin-top:6px;color:color-mix(in srgb, var(--color-text) 70%, transparent)">${s.label}</div>
        </div>`).join('')}
    </section>

    <section class="section">
      <span style="display:block;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-accent-700);margin-bottom:24px">${t.featuresKicker}</span>
      <div class="grid-3">
        ${t.features.map(f => `
          <div class="card elev-sm" style="padding:24px;gap:12px">
            <div style="width:40px;height:40px;border-radius:50%;background:var(--color-accent-100)"></div>
            <h3 class="card-title" style="font-size:19px;margin-top:8px">${f.title}</h3>
            <p class="card-body" style="font-size:14px;opacity:0.85">${f.copy}</p>
          </div>`).join('')}
      </div>
    </section>

    <section style="padding-bottom:56px">
      <div id="group-carousel" style="background:var(--color-accent-100);border-radius:40px;padding:44px clamp(24px,4vw,56px)">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap">
          <div style="max-width:60ch">
            <span class="tag tag-accent-2" style="margin-bottom:12px">${t.groupKicker}</span>
            <h2 style="font-size:26px;margin:10px 0 8px">${t.groupEventTitle}</h2>
            <p style="font-size:14.5px;line-height:1.6;margin:0;color:color-mix(in srgb, var(--color-text) 78%, transparent)">${t.groupEventSub}</p>
          </div>
          <div style="display:flex;gap:8px;flex:none">
            <button type="button" class="carousel-arrow" data-dir="-1" aria-label="Précédent">${icons.chevronLeft}</button>
            <button type="button" class="carousel-arrow" data-dir="1" aria-label="Suivant">${icons.chevronRight}</button>
          </div>
        </div>
        <div class="carousel-viewport" style="overflow:hidden;margin-top:22px">
          <div class="carousel-track" style="display:flex;transition:transform 0.5s ease">
            ${t.groupPhotos.map(p => `
              <div class="carousel-slide" style="flex:0 0 100%;min-width:0;padding-right:8px">
                <div class="hover-pair washed" style="border-radius:28px">
                  <div class="pair-a">${placeholder(p.label, '16/9')}</div>
                  <div class="pair-b">${placeholder(p.labelAlt, '16/9')}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>
        <div class="carousel-dots" style="display:flex;gap:6px;margin-top:20px">
          ${t.groupPhotos.map((_, i) => `<button type="button" class="carousel-dot" data-index="${i}" aria-label="Diapositive ${i + 1}"></button>`).join('')}
        </div>
      </div>
    </section>

    <section class="grid-2 section">
      <div>
        <span style="display:block;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-accent-700);margin-bottom:12px">${t.splitKicker}</span>
        <h2 style="font-size:30px;margin:0 0 14px">${t.splitTitle}</h2>
        <p style="font-size:15px;line-height:1.7;color:color-mix(in srgb, var(--color-text) 78%, transparent);max-width:48ch">${t.splitNote}</p>
      </div>
      <div style="border-radius:36px;overflow:hidden">
        <img src="img/atelier.jpg" alt="L'atelier de couture, machines à coudre et fils" style="width:100%;aspect-ratio:4/3;object-fit:cover">
      </div>
    </section>

    <section class="grid-2 section">
      <div class="washed" style="border-radius:36px;overflow:hidden">
        ${placeholder(t.founderPhotoLabel, '4/5')}
      </div>
      <div>
        <span style="display:block;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-accent-700);margin-bottom:12px">${t.founderKicker}</span>
        <blockquote style="font-family:var(--font-heading);font-weight:400;font-size:clamp(20px,2.2vw,26px);line-height:1.4;margin:0 0 18px;max-width:34ch">${t.founderQuote}</blockquote>
        <div class="card-title" style="font-size:16px">${t.founderName}</div>
        <p style="font-size:13.5px;color:color-mix(in srgb, var(--color-text) 70%, transparent);margin:2px 0 0">${t.founderRole}</p>
      </div>
    </section>

    <section class="section">
      <blockquote style="font-family:var(--font-heading);font-size:clamp(22px,2.4vw,28px);line-height:1.4;max-width:32ch;margin:0">${t.quote}</blockquote>
      <p style="font-size:14px;color:color-mix(in srgb, var(--color-text) 70%, transparent);margin:16px 0 0">${t.quoteBy}</p>
    </section>

    <section style="padding:0 0 64px">
      <div style="background:var(--color-accent-2-100);border-radius:40px;padding:44px clamp(24px,4vw,56px);display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between">
        <div style="max-width:46ch">
          <h3 style="font-size:26px;margin:0 0 10px">${t.closeTitle}</h3>
          <p style="font-size:15px;line-height:1.6;margin:0;color:color-mix(in srgb, var(--color-text) 78%, transparent)">${t.closeSub}</p>
        </div>
        <a href="contact.html" class="btn btn-primary" style="height:44px;padding-inline:24px">${t.ctaPrimary}</a>
      </div>
    </section>`;

  initCarousel(document.getElementById('group-carousel'));
}

function renderServices() {
  const { dict } = initShell('services');
  const s = dict.services;

  document.getElementById('content').innerHTML = `
    <section style="padding:56px 0 40px">
      <span style="display:block;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-accent-700);margin-bottom:14px">${s.kicker}</span>
      <h1 style="font-size:clamp(32px,4.6vw,52px);margin:0;max-width:18ch">${s.title}</h1>
      <p style="font-size:16px;line-height:1.6;max-width:52ch;margin:18px 0 0;color:color-mix(in srgb, var(--color-text) 78%, transparent)">${s.sub}</p>
    </section>

    <section class="grid-3" style="padding-bottom:56px">
      ${s.cards.map(c => `
        <div class="card elev-sm" style="padding:26px;gap:10px">
          <span class="tag tag-accent" style="align-self:flex-start">${c.tag}</span>
          <h3 class="card-title" style="font-size:20px;margin-top:6px">${c.title}</h3>
          <p class="card-body" style="font-size:14px;opacity:0.85">${c.body}</p>
        </div>`).join('')}
    </section>

    <section style="padding-bottom:56px">
      <h2 style="font-size:28px;margin:0 0 8px">${s.tarifsTitle}</h2>
      <p style="font-size:14.5px;color:color-mix(in srgb, var(--color-text) 75%, transparent);margin:0 0 20px;max-width:56ch">${s.tarifsSub}</p>
      <div style="overflow-x:auto">
        <table class="table">
          <thead><tr><th>${s.tarifsHead[0]}</th><th>${s.tarifsHead[1]}</th></tr></thead>
          <tbody>
            ${s.tarifs.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p style="font-size:12.5px;color:color-mix(in srgb, var(--color-text) 60%, transparent);margin-top:12px">${s.tarifsNote}</p>
    </section>

    <section style="padding-bottom:64px">
      <h2 style="font-size:28px;margin:0 0 28px">${s.processTitle}</h2>
      <div class="grid-4">
        ${s.process.map((p, i) => `
          <div>
            <div style="width:36px;height:36px;border-radius:50%;background:var(--color-accent-2-200);display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);color:var(--color-accent-2-800);margin-bottom:12px">${i + 1}</div>
            <h4 style="font-size:17px;margin:0 0 6px">${p.title}</h4>
            <p style="font-size:13.5px;line-height:1.55;color:color-mix(in srgb, var(--color-text) 78%, transparent);margin:0">${p.copy}</p>
          </div>`).join('')}
      </div>
    </section>

    <section style="padding:0 0 64px">
      <div style="background:var(--color-accent-2-100);border-radius:40px;padding:44px clamp(24px,4vw,56px);display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between">
        <div style="max-width:46ch"><h3 style="font-size:24px;margin:0">${dict.home.closeTitle}</h3></div>
        <a href="contact.html" class="btn btn-primary" style="height:44px;padding-inline:24px">${dict.home.ctaPrimary}</a>
      </div>
    </section>`;
}

function renderGallery() {
  const { dict } = initShell('gallery');
  const g = dict.gallery;

  document.getElementById('content').innerHTML = `
    <section style="padding:56px 0 36px">
      <span style="display:block;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-accent-700);margin-bottom:14px">${g.kicker}</span>
      <h1 style="font-size:clamp(32px,4.6vw,52px);margin:0;max-width:16ch">${g.title}</h1>
      <p style="font-size:16px;line-height:1.6;max-width:52ch;margin:18px 0 0;color:color-mix(in srgb, var(--color-text) 78%, transparent)">${g.sub}</p>
    </section>

    <section class="grid-3" style="padding-bottom:64px">
      ${g.items.map(it => `
        <figure class="washed" style="margin:0;border-radius:24px;position:relative">
          <div class="hover-pair">
            <div class="pair-a">${placeholder('Photo de réalisation', '4/5')}</div>
            <div class="pair-b">${placeholder('Autre vue', '4/5')}</div>
          </div>
          <span class="tag tag-accent-2" style="position:absolute;top:12px;left:12px;z-index:2">${it.tag}</span>
          <figcaption style="padding:10px 2px 0;font-size:12.5px;color:color-mix(in srgb, var(--color-text) 70%, transparent)">${it.caption}</figcaption>
        </figure>`).join('')}
    </section>`;
}

function renderContact() {
  const { dict } = initShell('contact');
  const c = dict.contact;

  document.getElementById('content').innerHTML = `
    <section style="padding:56px 0 40px">
      <span style="display:block;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-accent-700);margin-bottom:14px">${c.kicker}</span>
      <h1 style="font-size:clamp(32px,4.6vw,52px);margin:0;max-width:16ch">${c.title}</h1>
      <p style="font-size:16px;line-height:1.6;max-width:52ch;margin:18px 0 0;color:color-mix(in srgb, var(--color-text) 78%, transparent)">${c.sub}</p>
    </section>

    <section class="grid-2" style="padding-bottom:64px;align-items:start">
      <div style="display:flex;flex-direction:column;gap:16px">
        <a href="https://wa.me/237677123456" target="_blank" rel="noopener" class="card elev-sm" style="text-decoration:none;color:inherit;flex-direction:row;align-items:center;gap:16px;padding:20px">
          <div class="icon-circle" style="background:var(--color-accent-2-200);color:var(--color-accent-2-800)">${icons.messageCircle}</div>
          <div>
            <div class="card-title" style="font-size:15px">${c.whatsappLabel}</div>
            <div style="font-size:13.5px;color:color-mix(in srgb, var(--color-text) 75%, transparent)">${c.whatsappValue}</div>
          </div>
        </a>
        <div class="card elev-sm" style="flex-direction:row;align-items:center;gap:16px;padding:20px">
          <div class="icon-circle" style="background:var(--color-accent-100);color:var(--color-accent-800)">${icons.mapPin}</div>
          <div>
            <div class="card-title" style="font-size:15px">${c.addressLabel}</div>
            <div style="font-size:13.5px;color:color-mix(in srgb, var(--color-text) 75%, transparent)">${c.addressValue}</div>
          </div>
        </div>
        <div class="card elev-sm" style="flex-direction:row;align-items:center;gap:16px;padding:20px">
          <div class="icon-circle" style="background:var(--color-accent-2-200);color:var(--color-accent-2-800)">${icons.clock}</div>
          <div>
            <div class="card-title" style="font-size:15px">${c.hoursLabel}</div>
            <div style="font-size:13.5px;color:color-mix(in srgb, var(--color-text) 75%, transparent)">${c.hoursValue}</div>
          </div>
        </div>
        <div class="card elev-sm" style="flex-direction:row;align-items:center;gap:16px;padding:20px">
          <div class="icon-circle" style="background:var(--color-accent-100);color:var(--color-accent-800)">${icons.share}</div>
          <div>
            <div class="card-title" style="font-size:15px">${c.socialLabel}</div>
            <div style="display:flex;gap:10px;margin-top:6px">
              <a href="https://instagram.com" target="_blank" rel="noopener" class="stitch-badge" aria-label="Instagram" title="Instagram">${icons.instagramStitch}</a>
              <a href="https://facebook.com" target="_blank" rel="noopener" class="stitch-badge" aria-label="Facebook" title="Facebook">${icons.facebookStitch}</a>
            </div>
          </div>
        </div>
      </div>

      <form class="card elev-md" style="padding:28px;gap:16px" id="contact-form">
        <h3 class="card-title" style="font-size:18px">${c.formTitle}</h3>
        <div class="field">
          <label for="f-name">${c.formName}</label>
          <input class="input" type="text" id="f-name" name="name" placeholder="${c.formName}" required>
        </div>
        <div class="field">
          <label for="f-phone">${c.formPhone}</label>
          <input class="input" type="tel" id="f-phone" name="phone" placeholder="+237 6XX XXX XXX" required>
        </div>
        <div class="field">
          <label for="f-message">${c.formMessage}</label>
          <textarea class="input" id="f-message" name="message" rows="4" placeholder="${c.formMessage}" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-block">${c.formSubmit}</button>
      </form>
    </section>`;

  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('f-name').value;
    const message = document.getElementById('f-message').value;
    const text = encodeURIComponent(`${name} — ${message}`);
    window.open(`https://wa.me/237677123456?text=${text}`, '_blank', 'noopener');
  });
}
