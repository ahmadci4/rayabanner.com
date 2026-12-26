// 1. Hero Theme & Text Switcher
const heroSection = document.getElementById('hero');
const heroBgText = document.getElementById('heroBgText');
const heroTitle = document.getElementById('heroTitle');
const heroSubtitle = document.getElementById('heroSubtitle');
const swatches = document.querySelectorAll('.swatch');

swatches.forEach((swatch) => {
  swatch.addEventListener('click', () => {
    swatches.forEach((s) => s.classList.remove('active'));
    swatch.classList.add('active');

    // Ganti class tema warna
    heroSection.className = 'hero-section ' + swatch.dataset.theme;

    // Update teks dengan efek transisi ringan
    heroBgText.style.opacity = '0';
    setTimeout(() => {
      heroBgText.textContent = swatch.dataset.bgtext;
      heroTitle.innerHTML = swatch.dataset.title;
      heroSubtitle.textContent = swatch.dataset.sub;
      heroBgText.style.opacity = '1';
    }, 180);
  });
});

// 2. 4-Column Expanding Accordion
const panels = document.querySelectorAll('.acc-panel');

panels.forEach((panel) => {
  panel.addEventListener('mouseenter', () => {
    panels.forEach((p) => p.classList.remove('active'));
    panel.classList.add('active');
  });

  panel.addEventListener('click', () => {
    panels.forEach((p) => p.classList.remove('active'));
    panel.classList.add('active');
  });
});

// 3. Scroll Reveal untuk Section Detail (Zig-Zag)
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((el) => observer.observe(el));
