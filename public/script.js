// ===== Vietnamese Culinary R&D Club — interactions =====
(function () {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const solid = header.dataset.solid === 'true';

  // Header đổi nền khi cuộn (trang con luôn có nền)
  const onScroll = () => header.classList.toggle('scrolled', solid || window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu mobile
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    document.body.classList.toggle('nav-open');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    document.body.classList.remove('nav-open');
  }));

  // Hiệu ứng hiện dần khi cuộn tới
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el, i) => {
      if (el.closest('.hero')) return; // hero dùng animation CSS riêng
      el.style.transitionDelay = (i % 6) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // Đếm số
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count;
      let n = 0;
      el.textContent = '0';
      const step = () => { n++; el.textContent = n; if (n < end) setTimeout(step, 120); };
      step();
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(c => cio.observe(c));

  // Đánh dấu mục menu đang xem (chỉ trên trang chủ)
  const links = [...nav.querySelectorAll('a')];
  const onHome = !!document.getElementById('about');
  if (onHome) {
    const sio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.hash === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(l => { const s = l.hash && document.getElementById(l.hash.slice(1)); if (s) sio.observe(s); });
  } else {
    links.forEach(l => l.classList.toggle('active', !l.hash && location.pathname.startsWith(l.pathname)));
  }

  // Chuyển ngôn ngữ VI / EN
  const i18n = document.querySelectorAll('[data-en]');
  i18n.forEach(el => { el.dataset.vi = el.textContent; });
  const setLang = lang => {
    i18n.forEach(el => { el.textContent = lang === 'en' ? el.dataset.en : el.dataset.vi; });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-toggle button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    try { localStorage.setItem('vcrd-lang', lang); } catch (_) {}
  };
  document.querySelectorAll('.lang-toggle button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  try { if (localStorage.getItem('vcrd-lang') === 'en') setLang('en'); } catch (_) {}

  // Form liên hệ: gửi tới Netlify Forms (không tải lại trang)
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const en = document.documentElement.lang === 'en';
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    note.hidden = false;
    note.classList.remove('is-error');
    note.textContent = en ? 'Sending…' : 'Đang gửi…';
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(res.status);
      note.textContent = en
        ? 'Thank you! We have received your message and will reply soon.'
        : 'Cảm ơn bạn! Chúng tôi đã nhận được lời nhắn và sẽ phản hồi sớm.';
      form.reset();
    } catch (_) {
      note.classList.add('is-error');
      note.textContent = en
        ? 'Sorry, the message could not be sent. Please try again or email us directly.'
        : 'Xin lỗi, chưa gửi được lời nhắn. Bạn thử lại hoặc gửi email trực tiếp cho chúng tôi nhé.';
    } finally {
      btn.disabled = false;
    }
  });
})();
