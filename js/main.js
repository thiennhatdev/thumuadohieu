

  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let current = 0;
  let timer;

  function showSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');

    current = index;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function autoSlide() {
    timer = setInterval(() => {
      let next = (current + 1) % slides.length;
      showSlide(next);
    }, 4000);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      showSlide(Number(dot.dataset.slide));
      autoSlide();
    });
  });

  autoSlide();

  

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuClose = document.getElementById('menuClose');
  const menuLinks = mobileMenu.querySelectorAll('a');

  function openMenu() {
    mobileMenu.classList.add('active');
  }

  function closeMenu() {
    mobileMenu.classList.remove('active');
  }

  hamburger.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);

  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* Click nền tối để đóng */
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) closeMenu();
  });


  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');

  let w, h;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const snowflakes = [];
  const COUNT = window.innerWidth < 768 ? 60 : 120;

  for (let i = 0; i < COUNT; i++) {
    snowflakes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 1,
      d: Math.random() * 1 + 0.5
    });
  }

  function drawSnow() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.beginPath();

    snowflakes.forEach(f => {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    });

    ctx.fill();
    moveSnow();
  }

  function moveSnow() {
    snowflakes.forEach(f => {
      f.y += f.d;
      f.x += Math.sin(f.y * 0.01) * 0.3;

      if (f.y > h) {
        f.y = -10;
        f.x = Math.random() * w;
      }
    });
  }

  function animateSnow() {
    drawSnow();
    requestAnimationFrame(animateSnow);
  }

  animateSnow();

  window.addEventListener("load", () => {
    document.querySelector(".banner-text").classList.add("animate");
  });

  const track = document.getElementById('logoTrack');
  let items = document.querySelectorAll('.logo-item');

  const GAP = 80;
  const ITEM_WIDTH = 160 + GAP;

  // Clone item đầu
  const firstClone = items[0].cloneNode(true);
  track.appendChild(firstClone);

  items = document.querySelectorAll('.logo-item');

  let index = 0;

  function slide() {
    index++;
    track.style.transition = 'transform 0.8s ease-in-out';
    track.style.transform = `translateX(-${index * ITEM_WIDTH}px)`;

    // Khi chạm clone
    if (index === items.length - 1) {
      setTimeout(() => {
        track.style.transition = 'none';
        track.style.transform = 'translateX(0)';
        index = 0;
      }, 800); // đúng bằng thời gian transition
    }
  }

  setInterval(slide, 2500);

  document.addEventListener('DOMContentLoaded', () => {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('lightboxClose');

    galleryImages.forEach(img => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
      });
    });

    closeBtn.addEventListener('click', () => {
      lightbox.classList.remove('active');
      lightboxImg.src = '';
    });

    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
        lightboxImg.src = '';
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        lightbox.classList.remove('active');
        lightboxImg.src = '';
      }
    });
  });
