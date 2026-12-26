const WHATSAPP_NUMBER = "6281234567890";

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
    heroSection.className = 'hero-section ' + swatch.dataset.theme;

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

// 3. Scroll Reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.18 }
);
reveals.forEach((el) => observer.observe(el));

// 4. Data Galeri Kategori (muncul hanya saat tombol kategori diklik)
const CATALOG_DATA = [
  {
    id: "acara",
    title: "Spanduk Acara",
    items: [
      { title: "Spanduk Acara 1", src: "images/acara-1.jpg" },
      { title: "Spanduk Acara 2", src: "images/acara-2.jpg" },
      { title: "Spanduk Acara 3", src: "images/acara-3.jpg" },
      { title: "Spanduk Acara 4", src: "images/acara-4.jpg" }
    ]
  },
  {
    id: "partai",
    title: "Spanduk Partai",
    items: [
      { title: "Spanduk Partai 1", src: "images/partai-1.jpg" },
      { title: "Spanduk Partai 2", src: "images/partai-2.jpg" },
      { title: "Spanduk Partai 3", src: "images/partai-3.jpg" },
      { title: "Spanduk Partai 4", src: "images/partai-4.jpg" }
    ]
  },
  {
    id: "umkm",
    title: "Spanduk UMKM",
    items: [
      { title: "Spanduk UMKM 1", src: "images/umkm-1.jpg" },
      { title: "Spanduk UMKM 2", src: "images/umkm-2.jpg" },
      { title: "Spanduk UMKM 3", src: "images/umkm-3.jpg" },
      { title: "Spanduk UMKM 4", src: "images/umkm-4.jpg" }
    ]
  },
  {
    id: "haribesar",
    title: "Spanduk Hari Besar",
    items: [
      { title: "Spanduk Hari Besar 1", src: "images/haribesar-1.jpg" },
      { title: "Spanduk Hari Besar 2", src: "images/haribesar-2.jpg" },
      { title: "Spanduk Hari Besar 3", src: "images/haribesar-3.jpg" },
      { title: "Spanduk Hari Besar 4", src: "images/haribesar-4.jpg" }
    ]
  },
  {
    id: "lainnya",
    title: "Dan Lain Lain",
    items: [
      { title: "Desain Lainnya 1", src: "images/lainnya-1.jpg" },
      { title: "Desain Lainnya 2", src: "images/lainnya-2.jpg" },
      { title: "Desain Lainnya 3", src: "images/lainnya-3.jpg" },
      { title: "Desain Lainnya 4", src: "images/lainnya-4.jpg" }
    ]
  }
];

const drawer = document.getElementById("categoryDrawer");
const drawerTabs = document.getElementById("drawerTabs");
const drawerGrid = document.getElementById("drawerGrid");
const drawerTitle = document.getElementById("drawerTitle");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");
const btnOrderWA = document.getElementById("btnOrderWA");

function openCategoryDrawer(categoryId = "acara") {
  drawer.classList.add("open");
  renderTabs(categoryId);
  renderGallery(categoryId);
}

function closeCategoryDrawer() {
  drawer.classList.remove("open");
}

drawer.addEventListener("click", (e) => {
  if (e.target === drawer) closeCategoryDrawer();
});

function renderTabs(activeId) {
  drawerTabs.innerHTML = "";
  CATALOG_DATA.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "tab-btn" + (cat.id === activeId ? " active" : "");
    btn.textContent = cat.title;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(cat.id);
    });
    drawerTabs.appendChild(btn);
  });
}

function renderGallery(categoryId) {
  const cat = CATALOG_DATA.find((c) => c.id === categoryId) || CATALOG_DATA[0];
  drawerTitle.textContent = cat.title;
  drawerGrid.innerHTML = "";

  cat.items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "design-card";
    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="design-fallback" style="display:none;">
        <span>${item.title}</span>
        <small>${item.src}</small>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(item, cat.title));
    drawerGrid.appendChild(card);
  });
}

function openLightbox(item, categoryName) {
  lightboxImg.src = item.src;
  lightboxCaption.textContent = `${categoryName} — ${item.title}`;
  const msg = encodeURIComponent(`Halo RAYA BANNER, saya ingin pesan desain "${item.title}" dari kategori ${categoryName}.`);
  btnOrderWA.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  lightbox.classList.add("open");
}

closeLightbox.addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.remove("open");
});
