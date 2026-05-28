// =============================================
//  ANJALI FOODS — script.js
//  Navbar + Hero Section Interactions
// =============================================

// ===== NAVBAR: Transparent at top, blurred on scroll =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');

  // Animate hamburger to X
  const spans = hamburger.querySelectorAll('span');
  hamburger.classList.toggle('is-open');

  if (hamburger.classList.contains('is-open')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// ===== ACTIVE NAV LINK =====
const navAnchors = document.querySelectorAll('.nav-links a');

navAnchors.forEach(link => {
  link.addEventListener('click', () => {
    navAnchors.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// ===== SCROLL-TRIGGERED ANIMATIONS for nutrition cards =====
// Uses IntersectionObserver so cards animate when they enter view
const animatedEls = document.querySelectorAll(
  '.animate-fade-up, .animate-fade-left, .animate-float'
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

animatedEls.forEach(el => {
  // Pause all animations initially; let observer trigger them
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

// ===== HERO PARALLAX on mouse move =====
const heroSection = document.querySelector('.hero');
const productImg  = document.querySelector('.product-img');
const bgShapes    = document.querySelectorAll('.hero-bg-shape');

if (heroSection && productImg) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const cx   = rect.width  / 2;
    const cy   = rect.height / 2;
    const dx   = (e.clientX - rect.left - cx) / cx; // -1 to 1
    const dy   = (e.clientY - rect.top  - cy) / cy; // -1 to 1

    // Subtle product tilt
    productImg.style.transform =
      `translateY(${Math.sin(Date.now() / 1200) * 12}px)
       rotateY(${dx * 8}deg)
       rotateX(${-dy * 5}deg)`;

    // Background shapes drift
    bgShapes.forEach((shape, i) => {
      const factor = (i + 1) * 8;
      shape.style.transform =
        `translate(${dx * factor}px, ${dy * factor}px)`;
    });
  });

  heroSection.addEventListener('mouseleave', () => {
    productImg.style.transform = '';
    bgShapes.forEach(shape => {
      shape.style.transform = '';
    });
  });
}

// =============================================
//  PRODUCT IMAGE AUTO SLIDER — changes every 3s
// =============================================
const productImgs = document.querySelectorAll('.product-img');
const dots        = document.querySelectorAll('.dot');
let currentImg    = 0;

function showImage(index) {
  // Remove active from all
  productImgs.forEach(img => img.classList.remove('active-img'));
  dots.forEach(dot => dot.classList.remove('active-dot'));

  // Set new active
  productImgs[index].classList.add('active-img');
  dots[index].classList.add('active-dot');
  currentImg = index;
}

// Auto slide every 3 seconds
let sliderInterval = setInterval(() => {
  let next = (currentImg + 1) % productImgs.length;
  showImage(next);
}, 3000);

// Click on dots to manually switch
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    clearInterval(sliderInterval); // stop auto on manual click
    showImage(i);
    // Restart auto after manual click
    sliderInterval = setInterval(() => {
      let next = (currentImg + 1) % productImgs.length;
      showImage(next);
    }, 3000);
  });
});

// ===== WHY CHOOSE US — Card entrance animations =====
const whyCards = document.querySelectorAll('.why-card');

const whyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        whyObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0 }
);

whyCards.forEach(card => whyObserver.observe(card));


// ===== ABOUT SECTION — Scroll Animations =====
const aboutLeft    = document.querySelector('.about-left');
const aboutIconCards = document.querySelectorAll('.about-icon-card');
const polaroids    = document.querySelectorAll('.polaroid');

const aboutObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        aboutObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0 }
);

if (aboutLeft)       aboutObserver.observe(aboutLeft);
aboutIconCards.forEach(el => aboutObserver.observe(el));
polaroids.forEach(el => aboutObserver.observe(el));

// ===== CONTACT SECTION ANIMATIONS =====
const contactLeft  = document.querySelector('.contact-left');
const contactRight = document.querySelector('.contact-right');
const contactMap   = document.querySelector('.contact-map');
const infoItems    = document.querySelectorAll('.contact-info-item');

const contactObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        contactObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0 }
);

[contactLeft, contactRight, contactMap, ...infoItems].forEach(el => {
  if (el) contactObserver.observe(el);
});


// ===== CONTACT FORM — Send to Email via Formspree =====


const contactForm  = document.getElementById('contactForm');
const submitBtn    = document.getElementById('submitBtn');
const btnText      = submitBtn.querySelector('.btn-text');
const btnLoader    = submitBtn.querySelector('.btn-loader');
const formSuccess  = document.getElementById('formSuccess');
const formFail     = document.getElementById('formFail');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = document.getElementById('cf-name');
  const email   = document.getElementById('cf-email');
  const message = document.getElementById('cf-message');
  let valid = true;

  // Clear previous errors
  document.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));
  document.querySelectorAll('.form-group input, .form-group textarea')
    .forEach(el => el.classList.remove('error'));

  // Validate
  if (!name.value.trim()) {
    name.classList.add('error');
    name.nextElementSibling.classList.add('show');
    valid = false;
  }
  if (!email.value.trim() || !/\S+@\S+\.\S+/.test(email.value)) {
    email.classList.add('error');
    email.nextElementSibling.classList.add('show');
    valid = false;
  }
  if (!message.value.trim()) {
    message.classList.add('error');
    message.nextElementSibling.classList.add('show');
    valid = false;
  }

  if (!valid) return;

  // Show loading
  btnText.hidden   = true;
  btnLoader.hidden = false;
  submitBtn.disabled = true;
  formSuccess.hidden = true;
  formFail.hidden    = true;

  try {
    const res = await fetch('https://formspree.io/f/xykvpgaw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name:    name.value,
        email:   email.value,
        message: message.value
      })
    });

    if (res.ok) {
      formSuccess.hidden = false;
      contactForm.reset();
    } else {
      formFail.hidden = false;
    }
  } catch {
    formFail.hidden = false;
  } finally {
    btnText.hidden     = false;
    btnLoader.hidden   = true;
    submitBtn.disabled = false;
  }
});

// ===== FOOTER ANIMATIONS =====
const footerTop    = document.querySelector('.footer-top');
const footerBrand  = document.querySelector('.footer-brand');
const footerBottom = document.querySelector('.footer-bottom');

const footerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        footerObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0 }
);

[footerTop, footerBrand, footerBottom].forEach(el => {
  if (el) footerObserver.observe(el);
});


// ===== FOOTER BRAND TEXT — letter spacing on scroll =====
const brandText = document.querySelector('.footer-brand-text');

if (brandText) {
  window.addEventListener('scroll', () => {
    const rect    = brandText.getBoundingClientRect();
    const visible = rect.top < window.innerHeight && rect.bottom > 0;
    if (visible) {
      const progress = 1 - rect.top / window.innerHeight;
      const spacing  = Math.min(progress * 0.06, 0.04);
      brandText.style.letterSpacing = `${spacing}em`;
    }
  });
}