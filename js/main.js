/* ═══════════════════════════════════════════
   Jasmine Pırlanta Atolyesi — Main JS
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Loading Screen ──────────────────────── */
  const loader = document.getElementById('loader');
  document.body.classList.add('loading');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');
    }, 1800);
  });

  /* ── Scroll Progress Bar ─────────────────── */
  const progressBar = document.getElementById('progress-bar');
  function updateProgress() {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrolled / total * 100) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ── Navbar ──────────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ── Hamburger / Mobile Menu ─────────────── */
  const hamburger    = document.getElementById('hamburger');
  const mobileOverlay = document.getElementById('mobileOverlay');

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileOverlay.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileOverlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  /* ── Custom Cursor ───────────────────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const dot  = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left  = mouseX + 'px';
      dot.style.top   = mouseY + 'px';

      // Occasional sparkle
      if (Math.random() > 0.85) createSparkle(mouseX, mouseY);
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .product-card, .faq-question, .gallery-slide').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });

    document.addEventListener('mouseleave', () => {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });
  }

  function createSparkle(x, y) {
    const s = document.createElement('div');
    s.className = 'cursor-sparkle';
    const angle = Math.random() * 360;
    const dist  = 16 + Math.random() * 24;
    s.style.cssText = `
      left:${x}px; top:${y}px;
      width:${3+Math.random()*4}px;
      height:${3+Math.random()*4}px;
      --dx:${Math.cos(angle)*dist}px;
      --dy:${Math.sin(angle)*dist}px;
    `;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 700);
  }

  /* ── Hero Particles ──────────────────────── */
  const particlesContainer = document.querySelector('.hero-particles');
  if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      const size  = 1 + Math.random() * 3;
      const dur   = 6 + Math.random() * 12;
      const delay = Math.random() * -15;
      const dx    = (Math.random() - 0.5) * 200;
      const op    = 0.1 + Math.random() * 0.4;
      p.style.cssText = `
        left:${Math.random()*100}%;
        width:${size}px; height:${size}px;
        --dur:${dur}s; --delay:${delay}s;
        --dx:${dx}px; --op:${op};
        animation-delay:${delay}s;
      `;
      particlesContainer.appendChild(p);
    }
  }

  /* ── Counter Animation ───────────────────── */
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '+';
      let current  = 0;
      const step   = Math.max(1, Math.ceil(target / 80));
      const timer  = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + (current === target ? suffix : '');
        if (current >= target) clearInterval(timer);
      }, 18);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  /* ── Scroll Reveal ───────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || (i * 80);
        setTimeout(() => entry.target.classList.add('visible'), +delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    const siblings = el.parentElement ? el.parentElement.querySelectorAll('.reveal') : [];
    const idx = Array.from(siblings).indexOf(el);
    el.dataset.delay = idx * 90;
    revealObserver.observe(el);
  });

  /* ── Filter Tabs ─────────────────────────── */
  const filterTabs  = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('.product-card[data-category]');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      productCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = '';
        }
      });
    });
  });

  /* ── Product Modal ───────────────────────── */
  const modal     = document.getElementById('product-modal');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('[data-modal]').forEach(el => {
    el.addEventListener('click', () => {
      const key = el.dataset.modal;
      const data = PRODUCTS[key];
      if (!data) return;
      document.getElementById('modal-gem').textContent      = data.gem;
      document.getElementById('modal-category').textContent = data.category;
      document.getElementById('modal-name').textContent     = data.name;
      document.getElementById('modal-desc').textContent     = data.desc;
      document.getElementById('modal-specs').innerHTML = data.specs.map(s =>
        `<div class="modal-spec"><span class="modal-spec-label">${s[0]}</span><span class="modal-spec-val">${s[1]}</span></div>`
      ).join('');
      document.getElementById('modal-certs').innerHTML = data.certs.map(c =>
        `<span class="modal-cert-badge">${c}</span>`
      ).join('');
      document.getElementById('modal-wa-btn').onclick = () =>
        openWhatsApp(data.name);
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* Product data */
  const PRODUCTS = {
    solitaire: {
      gem: '💍', category: 'Tektaş Yüzük',
      name: 'Solitaire Tektaş Yüzük',
      desc: 'Klásik ve zamansız tasarımıyla öne çıkan bu tektaş yüzük, kişisel beğeninize göre 0.30ct ile 3.00ct arasında özelleştirilebilir. 18K beyaz altın kasanın içinde parlayan Round Brilliant kesim pırlanta, mükemmel ışık yansıması sunar.',
      specs: [
        ['Kesim', 'Round Brilliant'],
        ['Ayar', '18K Beyaz Altın / Platin seçeneği'],
        ['Berraklık', 'IF – VS1'],
        ['Renk', 'D – G'],
        ['Ağırlık', '0.30ct – 3.00ct (özel sipariş)'],
        ['Setting', 'Claw / Bezel (seçilebilir)'],
        ['Üretim Süresi', '10 – 18 İş günü'],
      ],
      certs: ['GIA Sertifikalı', 'Yaşam Boyu Garanti']
    },
    tennis: {
      gem: '📿', category: 'Tennis Kolye',
      name: 'Tennis Pırlanta Kolye',
      desc: 'Boydan boya dizili pırlantalarıyla göz kamaştıran bu tennis kolye, 18K sarı, beyaz veya rose altın seçenekleriyle sunulmaktadır. Toplam 2.00 ile 6.00 ct arasında özelleştirilebilir.',
      specs: [
        ['Kesim', 'Round Brilliant'],
        ['Ayar', '18K Sarı / Beyaz / Rose Altın'],
        ['Toplam Karat', '2.00ct – 6.00ct'],
        ['Pırlanta Adedi', '30 – 80 (seçime göre)'],
        ['Uzunluk', '40cm – 50cm (ayarlanabilir)'],
        ['Setting', 'Prong / Bezel'],
        ['Üretim Süresi', '14 – 21 İş günü'],
      ],
      certs: ['HRD Sertifikalı', 'Yaşam Boyu Garanti']
    },
    halo: {
      gem: '💎', category: 'Nişan Yüzüğü',
      name: 'Halo Nişan Yüzüğü',
      desc: 'Merkez taşın etrafını saran küçük pırlanta halkasıyla (halo) ihtişamlı bir görünüm sunan bu nişan yüzüğü, sevdiklerinize unutulmaz bir an yaşatmak için tasarlanmıştır.',
      specs: [
        ['Merkez Taş', 'Cushion / Round / Oval (seçilebilir)'],
        ['Ayar', '18K Rose / Beyaz / Sarı Altın'],
        ['Merkez Karat', '0.70ct – 2.00ct'],
        ['Halo Pırlantaları', '22 adet Round Brilliant'],
        ['Toplam Karat', 'Merkez + ~0.25ct halo'],
        ['Setting', 'Pavé Halo + Claw merkez'],
        ['Üretim Süresi', '14 – 21 İş günü'],
      ],
      certs: ['GIA Sertifikalı', '3D Tasarım Onayı', 'Yaşam Boyu Garanti']
    },
    stud: {
      gem: '✨', category: 'Pırlanta Küpe',
      name: 'Solitaire Stud Küpe',
      desc: 'Her ortama uyum sağlayan, sade şıklığıyla klasikleşmiş tektaş küpe. 4\'lü prong kasasıyla pırlantanın her yönden ışık almasına olanak tanır.',
      specs: [
        ['Kesim', 'Round Brilliant'],
        ['Ayar', '18K Beyaz / Sarı / Rose Altın'],
        ['Ağırlık (tekil)', '0.20ct – 1.00ct'],
        ['Berraklık', 'VS1 – VVS2'],
        ['Renk', 'D – F'],
        ['Setting', '4-Prong Basket'],
        ['Üretim Süresi', '7 – 14 İş günü'],
      ],
      certs: ['HRD Sertifikalı', 'Yaşam Boyu Garanti']
    },
    eternity: {
      gem: '⭐', category: 'Pırlanta Bileklik',
      name: 'Eternity Bileklik',
      desc: 'Tam çevre pırlanta dizisiyle sonsuzluğu simgeleyen eternity bileklik, kanaldan (channel) ya da köprüden (pavé) ayar seçeneğiyle özelleştirilebilir.',
      specs: [
        ['Kesim', 'Round Brilliant / Baguette'],
        ['Ayar', '18K Sarı / Beyaz Altın'],
        ['Toplam Karat', '2.00ct – 8.00ct'],
        ['Uzunluk', '16 – 20cm (ayarlanabilir)'],
        ['Setting', 'Channel / Pavé'],
        ['Üretim Süresi', '14 – 21 İş günü'],
      ],
      certs: ['GIA Sertifikalı', 'Yaşam Boyu Garanti']
    },
    princess: {
      gem: '🌟', category: 'Kolye',
      name: 'Princess Cut Solitaire Kolye',
      desc: 'Kare prenses kesiminin dramatik ışık oyununu sergileyen bu solitaire kolye, modern ve geometrik bir estetik sunar. İnce zinciriyle günlük şıklığın simgesi.',
      specs: [
        ['Kesim', 'Princess Cut'],
        ['Ayar', '18K Beyaz Altın'],
        ['Ağırlık', '0.50ct – 2.00ct'],
        ['Berraklık', 'VS1 – VVS2'],
        ['Renk', 'D – G'],
        ['Zincir Uzunluğu', '40 – 45cm (ayarlanabilir)'],
        ['Üretim Süresi', '10 – 18 İş günü'],
      ],
      certs: ['HRD Sertifikalı', 'Yaşam Boyu Garanti']
    },
  };

  /* ── Testimonials Slider ─────────────────── */
  const testimonialsTrack = document.querySelector('.testimonials-track');
  const testimonialDots   = document.querySelectorAll('.slider-dot[data-slider="testimonials"]');
  let testIndex = 0;
  const testCount = document.querySelectorAll('.testimonial-card').length;

  function goToTestimonial(i) {
    testIndex = (i + testCount) % testCount;
    if (testimonialsTrack) testimonialsTrack.style.transform = `translateX(-${testIndex * 100}%)`;
    testimonialDots.forEach((d, idx) => d.classList.toggle('active', idx === testIndex));
  }

  document.getElementById('test-prev')?.addEventListener('click', () => goToTestimonial(testIndex - 1));
  document.getElementById('test-next')?.addEventListener('click', () => goToTestimonial(testIndex + 1));
  testimonialDots.forEach((d, i) => d.addEventListener('click', () => goToTestimonial(i)));

  setInterval(() => goToTestimonial(testIndex + 1), 6000);

  /* ── Gallery Slider ──────────────────────── */
  const galleryTrack = document.querySelector('.gallery-track');
  const galleryDots  = document.querySelectorAll('.gallery-dot');
  const slideWidth   = () => document.querySelector('.gallery-slide')?.offsetWidth + 2 || 0;
  let galleryIndex   = 0;
  const galleryCount = document.querySelectorAll('.gallery-slide').length;

  function goToGallery(i) {
    galleryIndex = Math.max(0, Math.min(i, galleryCount - getVisibleSlides()));
    if (galleryTrack) galleryTrack.style.transform = `translateX(-${galleryIndex * (slideWidth())}px)`;
    galleryDots.forEach((d, idx) => d.classList.toggle('active', idx === galleryIndex));
  }
  function getVisibleSlides() {
    if (window.innerWidth < 768)  return 1;
    if (window.innerWidth < 900)  return 2;
    return 3;
  }

  document.getElementById('gallery-prev')?.addEventListener('click', () => goToGallery(galleryIndex - 1));
  document.getElementById('gallery-next')?.addEventListener('click', () => goToGallery(galleryIndex + 1));
  galleryDots.forEach((d, i) => d.addEventListener('click', () => goToGallery(i)));

  window.addEventListener('resize', () => goToGallery(galleryIndex));

  /* ── FAQ Accordion ───────────────────────── */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question')?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── Back to Top ─────────────────────────── */
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    backToTop?.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── Mobile Sticky CTA ───────────────────── */
  const mobileCta = document.querySelector('.mobile-cta-bar');
  window.addEventListener('scroll', () => {
    mobileCta?.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  /* ── WhatsApp Helper ─────────────────────── */
  window.openWhatsApp = function(product = '') {
    const base = 'https://wa.me/905XXXXXXXXX';
    const msg  = product
      ? `Merhaba, "${product}" hakkında bilgi almak istiyorum.`
      : 'Merhaba, pırlanta tasarımı hakkında bilgi almak istiyorum.';
    window.open(base + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  };

  /* ── Contact Form ────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  const formMain    = document.getElementById('form-main');
  const formSuccess = document.getElementById('form-success');

  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    formMain.style.display = 'none';
    formSuccess.classList.add('show');
  });

  /* ── Smooth hash scroll ──────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 20;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });

  /* ── 4C scale bar animate ────────────────── */
  const scaleObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.fourc-scale-fill').forEach(fill => {
          const w = fill.dataset.width;
          fill.style.width = w;
        });
        scaleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.fourc-card').forEach(c => scaleObserver.observe(c));

});
