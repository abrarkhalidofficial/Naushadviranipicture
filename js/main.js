// Naushad Virani Pictures — site interactions
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  $('#year').textContent = new Date().getFullYear();

  // mobile menu
  const burger = $('#burger');
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('#menu a').forEach(a => a.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', false);
  }));

  // hero slideshow
  const slides = $$('.slide');
  let si = 0;
  if (slides.length > 1) setInterval(() => {
    slides[si].classList.remove('active');
    si = (si + 1) % slides.length;
    slides[si].classList.add('active');
  }, 6000);

  // reveal on scroll
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));

  // services list: hover swaps preview photo
  const svcImg = $('#svcImg');
  const svcItems = $$('.svc-list li');
  svcItems.forEach(li => li.addEventListener('mouseenter', () => {
    svcItems.forEach(x => x.classList.toggle('on', x === li));
    if (svcImg.getAttribute('src') === li.dataset.img) return;
    svcImg.style.opacity = 0;
    setTimeout(() => { svcImg.src = li.dataset.img; svcImg.style.opacity = 1; }, 200);
  }));
  if (svcItems[0]) svcItems[0].classList.add('on');
  // small photo next to each service (shown on phones)
  svcItems.forEach(li => {
    const t = document.createElement('img');
    t.className = 'svc-thumb'; t.src = li.dataset.img; t.alt = ''; t.loading = 'lazy';
    li.querySelector('a').appendChild(t);
  });

  // phone bottom bar: show after the hero, hide over the contact form
  const mbar = $('#mbar'), heroEl = $('.hero'), contactEl = $('#contact');
  const barState = () => {
    const pastHero = heroEl.getBoundingClientRect().bottom < 80;
    const atContact = contactEl.getBoundingClientRect().top < innerHeight * 0.85;
    mbar.classList.toggle('show', pastHero && !atContact);
  };
  barState();
  addEventListener('scroll', barState, { passive: true });

  // gallery filters
  const items = $$('.g-item');
  const filters = $$('.filter');
  function applyFilter(f) {
    filters.forEach(b => b.classList.toggle('active', b.dataset.filter === f));
    items.forEach(it => it.classList.toggle('hide', f !== 'all' && !it.dataset.cat.split(' ').includes(f)));
  }
  filters.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  $$('[data-filter]').forEach(a => { if (!a.classList.contains('filter')) a.addEventListener('click', () => applyFilter(a.dataset.filter)); });

  // lightbox
  const lb = $('#lightbox'), lbImg = $('.lb-img', lb), lbCount = $('.lb-count', lb);
  let list = [], idx = 0;
  function show(i) {
    idx = (i + list.length) % list.length;
    const a = list[idx];
    lbImg.style.opacity = 0;
    const img = new Image();
    img.onload = () => { lbImg.src = img.src; lbImg.alt = a.querySelector('img').alt; lbImg.style.opacity = 1; };
    img.src = a.getAttribute('href');
    lbCount.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
  }
  function open(a) {
    list = items.filter(it => !it.classList.contains('hide')).map(it => it.querySelector('a'));
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    show(list.indexOf(a));
  }
  function close() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  items.forEach(it => it.querySelector('a').addEventListener('click', e => { e.preventDefault(); open(e.currentTarget); }));
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', () => show(idx - 1));
  $('.lb-next', lb).addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    tx = null;
  });

  // booking form -> WhatsApp (prefilled) or Instagram DM (copied)
  const form = $('#bookForm'), note = $('#formNote');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || 'wa';
    const d = new FormData(form);
    const name = (d.get('name') || '').trim();
    if (!name) { note.textContent = 'Please enter your name.'; form.name.focus(); return; }
    const text = [
      'Hi Naushad Virani Pictures! I would like to check availability.',
      'Name: ' + name,
      'Date: ' + (d.get('date') || 'TBD'),
      'Venue: ' + ((d.get('venue') || '').trim() || 'TBD'),
      'Events: ' + (d.getAll('events').join(', ') || 'Not sure yet'),
      (d.get('msg') || '').trim()
    ].filter(Boolean).join('\n');
    if (via === 'wa') {
      note.textContent = 'Opening WhatsApp with your message…';
      window.open('https://wa.me/17708782506?text=' + encodeURIComponent(text), '_blank', 'noopener');
      return;
    }
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch (_) {}
    note.textContent = copied
      ? 'Message copied! Paste it in the Instagram chat that just opened.'
      : 'Instagram is opening. Please send us your date, venue and events.';
    window.open('https://ig.me/m/naushadviranipictures', '_blank', 'noopener');
  });
})();
