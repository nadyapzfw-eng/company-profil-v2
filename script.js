/* =============================================
   RYAN DECORATION — SCRIPT.JS
   All interactions & animations
   ============================================= */

'use strict';

// ===== NAVBAR SCROLL BEHAVIOR =====
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function openMobileMenu() {
  hamburger.classList.add('active');
  mobileMenu.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  if (mobileMenu.classList.contains('open')) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
mobileMenu.addEventListener('click', (e) => { if (e.target === mobileMenu) closeMobileMenu(); });

// ===== SCROLL TO SECTION =====
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== SMOOTH ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement?.children;
      let delay = 0;
      if (siblings) {
        const arr = Array.from(siblings);
        const idx = arr.indexOf(entry.target);
        delay = Math.min(idx * 80, 400);
      }
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== PORTFOLIO SLIDER — INFINITE LOOP =====
const portfolioTrack = document.getElementById('portfolio-track');
const portoPrev = document.getElementById('porto-prev');
const portoNext = document.getElementById('porto-next');
const portfolioDotsBar = document.getElementById('portfolio-dots-bar');

let portfolioIndex = 0;
let isPortDragging = false;
let portDragStartX = 0;
let portDragTranslate = 0;

function getCardWidth() {
  const card = portfolioTrack?.querySelector('.portfolio-thumb');
  if (!card) return 0;
  const style = getComputedStyle(portfolioTrack);
  const gap = parseFloat(style.gap) || 32;
  return card.offsetWidth + gap;
}

function getTotalCards() {
  return portfolioTrack?.querySelectorAll('.portfolio-thumb').length || 0;
}

function updatePortfolioDots() {
  const dots = portfolioDotsBar?.querySelectorAll('.portfolio-dot');
  if (!dots) return;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === portfolioIndex));
}

// INFINITE LOOP: memutar dari awal saat sudah sampai akhir
function goToPortfolioSlide(index) {
  const total = getTotalCards();
  if (total === 0) return;

  // Loop memutar: jika lewat batas, wrap around
  if (index >= total) index = 0;
  if (index < 0) index = total - 1;

  portfolioIndex = index;
  const cardWidth = getCardWidth();
  portfolioTrack.style.transform = `translateX(-${portfolioIndex * cardWidth}px)`;
  updatePortfolioDots();
}

portoPrev?.addEventListener('click', () => goToPortfolioSlide(portfolioIndex - 1));
portoNext?.addEventListener('click', () => goToPortfolioSlide(portfolioIndex + 1));

// Portfolio dots click
portfolioDotsBar?.querySelectorAll('.portfolio-dot').forEach((dot, i) => {
  dot.addEventListener('click', () => goToPortfolioSlide(i));
});

// Auto-rotate portfolio (diperlambat jadi 8 detik)
let portfolioInterval = 8000;
let portfolioAutoPlay = setInterval(() => goToPortfolioSlide(portfolioIndex + 1), portfolioInterval);

function resetPortfolioAutoPlay() {
  clearInterval(portfolioAutoPlay);
  portfolioAutoPlay = setInterval(() => goToPortfolioSlide(portfolioIndex + 1), portfolioInterval);
}

function stopPortfolioAutoPlay() {
  clearInterval(portfolioAutoPlay);
}

// Hover untuk pause (kursor diam di kotak portofolio)
const portfolioSectionWrapper = document.querySelector('.portfolio-slider-wrapper');
if (portfolioSectionWrapper) {
  portfolioSectionWrapper.addEventListener('mouseenter', stopPortfolioAutoPlay);
  portfolioSectionWrapper.addEventListener('mouseleave', () => {
    if (!isPortDragging) {
      resetPortfolioAutoPlay();
    }
  });
}

// Drag / swipe portfolio
if (portfolioTrack) {
  portfolioTrack.addEventListener('mousedown', (e) => {
    isPortDragging = true;
    portDragStartX = e.clientX;
    portDragTranslate = -portfolioIndex * getCardWidth();
    portfolioTrack.style.transition = 'none';
    portfolioTrack.style.cursor = 'grabbing';
    stopPortfolioAutoPlay();
  });

  portfolioTrack.addEventListener('mousemove', (e) => {
    if (!isPortDragging) return;
    const diff = e.clientX - portDragStartX;
    portfolioTrack.style.transform = `translateX(${portDragTranslate + diff}px)`;
  });

  const endPortDrag = (e) => {
    if (!isPortDragging) return;
    isPortDragging = false;
    portfolioTrack.style.transition = '';
    portfolioTrack.style.cursor = '';
    const diff = e.clientX - portDragStartX;
    if (diff < -60) goToPortfolioSlide(portfolioIndex + 1);
    else if (diff > 60) goToPortfolioSlide(portfolioIndex - 1);
    else goToPortfolioSlide(portfolioIndex);
  };

  portfolioTrack.addEventListener('mouseup', endPortDrag);
  portfolioTrack.addEventListener('mouseleave', (e) => {
    if (!isPortDragging) return;
    endPortDrag(e);
  });

  // Touch
  let touchStartX = 0;
  portfolioTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    portfolioTrack.style.transition = 'none';
    resetPortfolioAutoPlay();
  }, { passive: true });

  portfolioTrack.addEventListener('touchend', (e) => {
    portfolioTrack.style.transition = '';
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff < -50) goToPortfolioSlide(portfolioIndex + 1);
    else if (diff > 50) goToPortfolioSlide(portfolioIndex - 1);
    else goToPortfolioSlide(portfolioIndex);
  }, { passive: true });
}

// Recalculate on resize
window.addEventListener('resize', () => goToPortfolioSlide(portfolioIndex), { passive: true });

// ===== PHOTO SLIDER (INSIDE PORTFOLIO MODAL) =====
const photoStates = {};

function initPhotoTrack(trackId) {
  if (!photoStates[trackId]) photoStates[trackId] = 0;
}

// Ensure function is globally accessible if called from onclick inline
window.slidePhoto = function(trackId, direction) {
  initPhotoTrack(trackId);
  const track = document.getElementById(trackId);
  if (!track) return;
  const slides = track.querySelectorAll('.photo-slide');
  const total = slides.length;
  let next = photoStates[trackId] + direction;
  if (next < 0) next = total - 1;
  if (next >= total) next = 0;
  goToPhoto(trackId, next);
}

window.goToPhoto = function(trackId, index) {
  initPhotoTrack(trackId);
  const track = document.getElementById(trackId);
  if (!track) return;
  const slides = track.querySelectorAll('.photo-slide');
  const total = slides.length;
  index = Math.max(0, Math.min(index, total - 1));
  photoStates[trackId] = index;
  track.style.transform = `translateX(-${index * 100}%)`;

  const dotsContainer = document.getElementById(`dots-${trackId}`);
  dotsContainer?.querySelectorAll('.photo-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  const counter = document.getElementById(`counter-${trackId}`);
  if (counter) counter.textContent = `${index + 1} / ${total}`;
}

// ===== PORTFOLIO MODAL LOGIC =====
const portfolioData = [
  {
    category: "The Intimate Elegance",
    title: "The Grand Ballroom Elegance",
    tags: ["300 Tamu", "Intimate", "Semi Outdoor"],
    images: ["porto-1a.jpg", "porto-1b.jpg", "porto-1c.jpg"],
    story: `
      <p><strong>Tema:</strong> Royal Garden — Perpaduan nuansa emas, ivory, dan floral premium.</p><br>
      <p><strong>Tantangan:</strong> Klien membutuhkan transformasi total ballroom hotel bintang 5 dalam waktu hanya 16 jam sebelum akad dimulai.</p><br>
      <p><strong>Solusi:</strong> Tim kami bekerja dalam dua shift. Hasilnya: pelaminan setinggi 4 meter dengan backdrop bunga hidup & lampu kristal yang memukau lebih dari 500 tamu undangan.</p>
    `
  },
  {
    category: "Outdoor Intimat",
    title: "Enchanted Garden Party",
    tags: ["Outdoor", "Bohemian", "250 Tamu"],
    images: ["porto-2a.jpg", "porto-2b.jpg", "porto-2c.jpg"],
    story: `
      <p><strong>Tema:</strong> Bohemian Chic — White & Sage Green dengan elemen kayu alami dan tumblr floral.</p><br>
      <p><strong>Tantangan:</strong> Lokasi open-air yang harus tetap cantik meski cuaca tidak bisa diprediksi, plus budget terbatas.</p><br>
      <p><strong>Solusi:</strong> Instalasi canopy struktural + dekorasi berbasis elemen alam yang tetap indah dalam segala kondisi cuaca. Efisiensi biaya tanpa kompromi estetika.</p>
    `
  },
  {
    category: "Traditional Wedding",
    title: "Traditional Garden Party",
    tags: ["Elegant", "Outdoor", "LED Floor"],
    images: ["porto-3a.jpg", "porto-3b.jpg", "porto-3c.jpg"],
    story: `
      <p><strong>Tema:</strong> Earthy Heritage Outdoor — Brown, Purwaloka, dan Merah. Nuansa pesta malam yang glamor namun tetap playful.</p><br>
      <p><strong>Tantangan:</strong> Permintaan khusus instalasi  lampu gantung.</p><br>
      <p><strong>Solusi:</strong> Space planning optimal dengan zona entertainment terpisah. Hasilnya: tamu tidak mau pulang karena begitu berkesan!</p>
    `
  },
  {
    category: "Grand Wedding",
    title: "The Grand Ballroom Elegance",
    tags: ["Elegant", "Ballroom", "Branded"],
    images: ["porto-4a.jpg", "porto-4b.jpg", "porto-4c.jpg"],
    story: `
      <p><strong>Tema:</strong> Classic Elegance — Navy, Gold, & White. Formal namun tetap hangat dan berkesan.</p><br>
      <p><strong>Tantangan:</strong> Klien korporat membutuhkan setup dari siang hingga malam dalam 1 hari, dengan standar profesionalisme tinggi.</p><br>
      <p><strong>Solusi:</strong> Project management ketat dengan tim yang berpengalaman. Dekorasi backdrop custom branded, centrepiece meja, dan lighting dramatik.</p>
    `
  }
];

const portfolioModal = document.getElementById('portfolio-modal');
const modalBody = document.getElementById('modal-content-body');

window.openPortfolioModal = function(index) {
  const data = portfolioData[index];
  if (!data) return;

  const trackId = `modal-track-${index}`;
  
  // Build images HTML
  let slidesHtml = '';
  let dotsHtml = '';
  data.images.forEach((img, i) => {
    slidesHtml += `
      <div class="photo-slide">
        <img src="${img}" onerror="this.src='https://placehold.co/600x500/C9A96E/FAF7F2?text=Foto+${i+1}'" loading="lazy" />
      </div>
    `;
    dotsHtml += `<div class="photo-dot ${i === 0 ? 'active' : ''}" onclick="goToPhoto('${trackId}', ${i})"></div>`;
  });

  const tagsHtml = data.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('');

  modalBody.innerHTML = `
    <div class="modal-photos">
      <div class="photo-track" id="${trackId}">
        ${slidesHtml}
      </div>
      <nav class="photo-nav">
        <button class="photo-btn" onclick="slidePhoto('${trackId}', -1)">&#8592;</button>
        <button class="photo-btn" onclick="slidePhoto('${trackId}', 1)">&#8594;</button>
      </nav>
      <div class="photo-dots" id="dots-${trackId}">
        ${dotsHtml}
      </div>
      <span class="photo-counter-badge" id="counter-${trackId}">1 / ${data.images.length}</span>
    </div>
    <div class="modal-text">
      <div>
        <div class="card-category">${data.category}</div>
        <h3 class="card-title">${data.title}</h3>
        <div class="card-divider"></div>
        <div class="card-story">
          ${data.story}
        </div>
      </div>
      <div class="card-meta">
        ${tagsHtml}
      </div>
    </div>
  `;

  portfolioModal.classList.add('show');
  document.body.style.overflow = 'hidden'; // prevent bg scroll
  
  // init slider
  photoStates[trackId] = 0;
  goToPhoto(trackId, 0);
}

window.closePortfolioModal = function() {
  portfolioModal.classList.remove('show');
  document.body.style.overflow = '';
}

// ===== VENDOR MARQUEE — CSS Infinite + JS Drag (2 jari / cursor) =====
const vendorMarquee = document.getElementById('vendor-marquee');
const vendorWrapper = vendorMarquee?.parentElement;

// Fallback emoji untuk vendor-avatar jika gambar tidak ada
document.querySelectorAll('.vendor-avatar').forEach(avatar => {
  const img = avatar.querySelector('img');
  if (img) {
    const emojiFallbacks = ['📸','🎵','🍽️','💄','🎥','🕌','🎂','💐','👗','✉️',
                            '📸','🎵','🍽️','💄','🎥','🕌','🎂','💐','👗','✉️'];
    img.addEventListener('error', function() {
      // Hapus img dan tampilkan teks emoji sebagai fallback
      const idx = [...document.querySelectorAll('.vendor-avatar img')].indexOf(this);
      const emoji = emojiFallbacks[idx] || '✦';
      this.parentElement.textContent = emoji;
    });
  }
});

// Drag vendor marquee (mouse — kursor 2 jari feel)
let vendorDragStart = 0;
let vendorDragOffset = 0; // offset manual saat drag
let vendorIsDragging = false;
let vendorAnimOffset = 0; // posisi animasi CSS saat drag mulai

function getMarqueeCurrentX() {
  if (!vendorMarquee) return 0;
  const st = window.getComputedStyle(vendorMarquee);
  const matrix = new DOMMatrix(st.transform);
  return matrix.m41; // translateX value
}

if (vendorMarquee) {
  vendorMarquee.addEventListener('mousedown', (e) => {
    vendorIsDragging = true;
    vendorDragStart = e.clientX;
    vendorAnimOffset = getMarqueeCurrentX();
    vendorMarquee.classList.add('dragging');
    vendorMarquee.style.transform = `translateX(${vendorAnimOffset}px)`;
    vendorMarquee.style.animation = 'none';
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!vendorIsDragging) return;
    const diff = e.clientX - vendorDragStart;
    vendorMarquee.style.transform = `translateX(${vendorAnimOffset + diff}px)`;
  });

  window.addEventListener('mouseup', () => {
    if (!vendorIsDragging) return;
    vendorIsDragging = false;
    vendorMarquee.classList.remove('dragging');
    // Resume animation dari posisi sekarang
    const currentX = getMarqueeCurrentX();
    const marqueeWidth = vendorMarquee.scrollWidth / 2; // Set 1 = half
    const normalizedX = ((currentX % marqueeWidth) - marqueeWidth) % marqueeWidth;
    const progress = Math.abs(normalizedX / marqueeWidth);
    const delay = -(progress * 28); // 28s total duration
    vendorMarquee.style.transform = '';
    vendorMarquee.style.animation = `vendorScroll 28s ${delay}s linear infinite`;
  });

  // Touch drag vendor
  let vendorTouchStart = 0;
  let vendorTouchAnimOffset = 0;

  vendorMarquee.addEventListener('touchstart', (e) => {
    vendorTouchStart = e.touches[0].clientX;
    vendorTouchAnimOffset = getMarqueeCurrentX();
    vendorMarquee.classList.add('dragging');
    vendorMarquee.style.transform = `translateX(${vendorTouchAnimOffset}px)`;
    vendorMarquee.style.animation = 'none';
  }, { passive: true });

  vendorMarquee.addEventListener('touchmove', (e) => {
    const diff = e.touches[0].clientX - vendorTouchStart;
    vendorMarquee.style.transform = `translateX(${vendorTouchAnimOffset + diff}px)`;
  }, { passive: true });

  vendorMarquee.addEventListener('touchend', () => {
    vendorMarquee.classList.remove('dragging');
    const currentX = getMarqueeCurrentX();
    const marqueeWidth = vendorMarquee.scrollWidth / 2;
    const normalizedX = ((currentX % marqueeWidth) - marqueeWidth) % marqueeWidth;
    const progress = Math.abs(normalizedX / marqueeWidth);
    const delay = -(progress * 28);
    vendorMarquee.style.transform = '';
    vendorMarquee.style.animation = `vendorScroll 28s ${delay}s linear infinite`;
  }, { passive: true });
}

// Hover stop — sudah ditangani CSS (.vendor-slider-wrapper:hover .vendor-marquee)

// ===== FAQ ACCORDION =====
function toggleFAQ(faqId) {
  const item = document.getElementById(faqId);
  if (!item) return;
  const isOpen = item.classList.contains('open');
  const btn = item.querySelector('.faq-question');
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
  });
  if (!isOpen) {
    item.classList.add('open');
    btn?.setAttribute('aria-expanded', 'true');
  }
}

// ===== VIDEO FALLBACK =====
const heroVideo = document.getElementById('hero-video');
if (heroVideo) {
  heroVideo.addEventListener('error', () => {
    const wrapper = document.querySelector('.hero-video-wrapper');
    if (wrapper) wrapper.style.background = 'linear-gradient(135deg, #2D2016 0%, #1A1410 50%, #3D2D1C 100%)';
  });
  const playPromise = heroVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => heroVideo.setAttribute('controls', ''));
  }
}

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeLinkObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.style.opacity = isActive ? '1' : '';
        link.style.fontWeight = isActive ? '700' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeLinkObserver.observe(s));

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 1500) {
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    const suffix = el.getAttribute('data-suffix') || '';
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent;
      const match = text.match(/(\d+)/);
      if (match) {
        const num = parseInt(match[1]);
        const suffix = text.replace(/\d+/, '');
        el.setAttribute('data-suffix', suffix);
        animateCounter(el, num);
      }
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
  if (document.activeElement?.closest('#portfolio')) {
    if (e.key === 'ArrowLeft') { goToPortfolioSlide(portfolioIndex - 1); resetPortfolioAutoPlay(); }
    if (e.key === 'ArrowRight') { goToPortfolioSlide(portfolioIndex + 1); resetPortfolioAutoPlay(); }
  }
});

// ===== HERO PARTICLES (Light Orbs) =====
const particleCanvas = document.getElementById('hero-particles');
if (particleCanvas) {
  const ctx = particleCanvas.getContext('2d');
  let width, height;
  let particles = [];
  
  function resizeCanvas() {
    width = particleCanvas.width = particleCanvas.offsetWidth;
    height = particleCanvas.height = particleCanvas.offsetHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedY = Math.random() * 0.5 + 0.2;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < 0) {
        this.y = height;
        this.x = Math.random() * width;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
      ctx.fill();
    }
  }
  
  function initParticles() {
    particles = [];
    const particleCount = window.innerWidth < 768 ? 30 : 60; // Kurangi jumlah di mobile
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  
  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  
  initParticles();
  animateParticles();
}

// ===== MAGNETIC BUTTONS =====
const magneticBtns = document.querySelectorAll('.btn-primary, .btn-outline');
magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Menggerakkan tombol sedikit sesuai posisi kursor
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    btn.style.transition = 'none';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px)';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  });
});

// ===== PRELOADER =====
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // Delay sedikit agar animasi logo preloader terlihat
    setTimeout(() => {
      preloader.classList.add('loaded');
    }, 1800); 
  }
});

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  ['photo-track-1', 'photo-track-2', 'photo-track-3', 'photo-track-4'].forEach(id => initPhotoTrack(id));
  goToPortfolioSlide(0);
  console.log('🌸 Ryan Decoration Website — Initialized Successfully');
});
