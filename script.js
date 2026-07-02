'use strict';

const menuData = [
  { category: 'starters', name: 'Paneer Tikka', description: 'Char-grilled paneer cubes marinated in ginger, garlic and house spices.', price: '₹260', icon: '🧀', colors: ['#7A8F4E', '#3D2D1E'] },
  { category: 'starters', name: 'Kebab Platter', description: 'A trio of chicken, lamb and vegetable kebabs with mint chutney.', price: '₹320', icon: '🍢', colors: ['#C05F33', '#5C3926'] },
  { category: 'mains', name: 'Murgh Kali Mirch', description: 'Black pepper chicken simmered in a rich cream and onion sauce.', price: '₹410', icon: '🍗', colors: ['#8B4B29', '#2B2118'] },
  { category: 'mains', name: 'Dal Makhani', description: 'Slow-cooked lentils finished with butter, cream and cracked spices.', price: '₹240', icon: '🥣', colors: ['#6C4A2A', '#2B241E'] },
  { category: 'biryani', name: 'Hyderabadi Biryani', description: 'Saffron-scented basmati layered with spiced chicken and fried onions.', price: '₹420', icon: '🍛', colors: ['#A36D3B', '#2D1F12'] },
  { category: 'biryani', name: 'Veg Pulao', description: 'Fragrant rice with garden vegetables, whole spices and ghee.', price: '₹320', icon: '🥕', colors: ['#4B693C', '#2F231A'] },
  { category: 'breads', name: 'Garlic Naan', description: 'Soft, bubbled flatbread brushed with garlic butter.', price: '₹120', icon: '🫓', colors: ['#B27D45', '#3A2A1D'] },
  { category: 'breads', name: 'Roomali Roti', description: 'Thin, foldable bread cooked on a hot iron griddle.', price: '₹100', icon: '🥖', colors: ['#947145', '#2A221B'] },
  { category: 'desserts', name: 'Gulab Jamun', description: 'Warm rose-syrup dumplings served with crushed pistachios.', price: '₹180', icon: '🍮', colors: ['#C48A4B', '#2D221A'] },
  { category: 'desserts', name: 'Mango Kulfi', description: 'Creamy mango ice cream with roasted saffron and almond petals.', price: '₹190', icon: '🥭', colors: ['#E2AA4B', '#2C2118'] },
  { category: 'beverages', name: 'Masala Chai', description: 'Spiced tea brewed with ginger, cardamom and whole milk.', price: '₹90', icon: '☕', colors: ['#A76A35', '#2B2118'] },
  { category: 'beverages', name: 'Mango Lassi', description: 'Creamy mango yogurt drink with a hint of roasted cardamom.', price: '₹130', icon: '🥭', colors: ['#E8AE52', '#2A1F13'] }
];

const nav = document.getElementById('nav');
const navLinks = document.getElementById('navLinks');
const navBurger = document.getElementById('navBurger');
const menuTabs = Array.from(document.querySelectorAll('#menuTabs .tab'));
const menuGrid = document.getElementById('menuGrid');
const form = document.getElementById('reserveForm');
const formSuccess = document.getElementById('formSuccess');
const cursorGlow = document.getElementById('cursorGlow');
const canvases = Array.from(document.querySelectorAll('.ember-canvas'));

function buildDishCard(dish) {
  const card = document.createElement('article');
  card.className = 'dish';
  card.style.setProperty('--dish-c1', dish.colors[0]);
  card.style.setProperty('--dish-c2', dish.colors[1]);
  card.innerHTML = `
    <div class="dish-media">${dish.icon}</div>
    <div class="dish-body">
      <div class="dish-top">
        <h3 class="dish-name">${dish.name}</h3>
        <span class="dish-price">${dish.price}</span>
      </div>
      <p class="dish-desc">${dish.description}</p>
    </div>
  `;
  return card;
}

function renderMenu(category) {
  if (!menuGrid) return;
  const dishes = menuData.filter((item) => item.category === category);
  menuGrid.innerHTML = '';
  dishes.forEach((dish) => menuGrid.appendChild(buildDishCard(dish)));
}

function setActiveTab(tab) {
  if (!tab) return;
  menuTabs.forEach((item) => item.classList.toggle('active', item === tab));
  const glider = document.getElementById('tabGlider');
  if (glider && tab.parentElement) {
    const tabRect = tab.getBoundingClientRect();
    const parentRect = tab.parentElement.getBoundingClientRect();
    glider.style.width = `${tabRect.width}px`;
    glider.style.left = `${tabRect.left - parentRect.left}px`;
  }
  renderMenu(tab.dataset.cat);
}

function initTabs() {
  if (menuTabs.length === 0) return;
  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setActiveTab(tab);
      if (navLinks && navLinks.classList.contains('open')) {
        toggleMobileNav(false);
      }
    });
  });
  setActiveTab(menuTabs[0]);
  window.addEventListener('resize', () => setActiveTab(document.querySelector('#menuTabs .tab.active')));
}

function toggleMobileNav(forceState) {
  if (!navLinks || !navBurger) return;
  const isOpen = typeof forceState === 'boolean' ? forceState : !navLinks.classList.contains('open');
  navLinks.classList.toggle('open', isOpen);
  navBurger.classList.toggle('open', isOpen);
  navBurger.setAttribute('aria-expanded', String(isOpen));
}

function initMobileNav() {
  if (!navBurger || !navLinks) return;
  navBurger.addEventListener('click', () => toggleMobileNav());
  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      toggleMobileNav(false);
    }
  });
}

function handleScroll() {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 20);
}

function initRevealAnimations() {
  const revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length === 0) return;
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item, index) => {
    if (item.classList.contains('line')) {
      item.style.setProperty('--d', String(index * 120));
    }
    observer.observe(item);
  });
}

function initCursorGlow() {
  if (!cursorGlow || window.matchMedia('(pointer: coarse)').matches) return;
  document.addEventListener('pointermove', (event) => {
    cursorGlow.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    cursorGlow.style.opacity = '1';
  });
  document.addEventListener('pointerleave', () => {
    cursorGlow.style.opacity = '0';
  });
}

function initFormHandler() {
  if (!form || !formSuccess) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formSuccess.classList.add('show');
    form.reset();
    setTimeout(() => formSuccess.classList.remove('show'), 4500);
  });
}

function initLoader() {
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (!loader) return;
    loader.classList.add('hide');
    setTimeout(() => {
      loader.style.display = 'none';
    }, 800);
  });
}

function createCanvasEffect(canvas, color) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const particles = [];
  let width = canvas.clientWidth;
  let height = canvas.clientHeight;

  function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function createParticle() {
    return {
      x: Math.random() * width,
      y: height + Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -1 - Math.random() * 0.7,
      radius: 1 + Math.random() * 2,
      alpha: 0.12 + Math.random() * 0.25,
      life: 40 + Math.random() * 40,
    };
  }

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < 28; i += 1) {
      particles.push(createParticle());
    }
  }

  function updateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${color}, ${particle.alpha})`;
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.alpha -= 0.002;
      particle.life -= 1;
      if (particle.life <= 0 || particle.alpha <= 0) {
        Object.assign(particle, createParticle());
      }
    });
    requestAnimationFrame(updateParticles);
  }

  resizeCanvas();
  initParticles();
  updateParticles();
  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });
}

function initCanvasEffects() {
  canvases.forEach((canvas, index) => {
    createCanvasEffect(canvas, index === 0 ? '232,163,61' : '255,225,170');
  });
}

function initApp() {
  initTabs();
  initMobileNav();
  initRevealAnimations();
  initCursorGlow();
  initFormHandler();
  initCanvasEffects();
  initLoader();
  handleScroll();
  window.addEventListener('scroll', handleScroll);
}

document.addEventListener('DOMContentLoaded', initApp);
