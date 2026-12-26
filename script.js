// Ganti dengan nomor WhatsApp asli RAYA BANNER (format 62...)
const WHATSAPP_NUMBER = "6281234567890";

// Data Kategori & Daftar File Gambar
const CATALOG_DATA = [
  {
    id: "acara",
    label: "SPANDUK<br>ACARA",
    title: "Spanduk Acara",
    thumb: "images/kat-acara.jpg",
    items: [
      { title: "Spanduk Acara 1", src: "images/acara-1.jpg" },
      { title: "Spanduk Acara 2", src: "images/acara-2.jpg" },
      { title: "Spanduk Acara 3", src: "images/acara-3.jpg" },
      { title: "Spanduk Acara 4", src: "images/acara-4.jpg" }
    ]
  },
  {
    id: "partai",
    label: "SPANDUK<br>PARTAI",
    title: "Spanduk Partai",
    thumb: "images/kat-partai.jpg",
    items: [
      { title: "Spanduk Partai 1", src: "images/partai-1.jpg" },
      { title: "Spanduk Partai 2", src: "images/partai-2.jpg" },
      { title: "Spanduk Partai 3", src: "images/partai-3.jpg" },
      { title: "Spanduk Partai 4", src: "images/partai-4.jpg" }
    ]
  },
  {
    id: "umkm",
    label: "SPANDUK<br>UMKM",
    title: "Spanduk UMKM",
    thumb: "images/kat-umkm.jpg",
    items: [
      { title: "Spanduk UMKM 1", src: "images/umkm-1.jpg" },
      { title: "Spanduk UMKM 2", src: "images/umkm-2.jpg" },
      { title: "Spanduk UMKM 3", src: "images/umkm-3.jpg" },
      { title: "Spanduk UMKM 4", src: "images/umkm-4.jpg" }
    ]
  },
  {
    id: "haribesar",
    label: "SPANDUK<br>HARI<br>BESAR",
    title: "Spanduk Hari Besar",
    thumb: "images/kat-haribesar.jpg",
    items: [
      { title: "Spanduk Hari Besar 1", src: "images/haribesar-1.jpg" },
      { title: "Spanduk Hari Besar 2", src: "images/haribesar-2.jpg" },
      { title: "Spanduk Hari Besar 3", src: "images/haribesar-3.jpg" },
      { title: "Spanduk Hari Besar 4", src: "images/haribesar-4.jpg" }
    ]
  },
  {
    id: "lainnya",
    label: "DAN LAIN<br>LAIN",
    title: "Dan Lain Lain",
    thumb: "images/kat-lainnya.jpg",
    items: [
      { title: "Desain Lainnya 1", src: "images/lainnya-1.jpg" },
      { title: "Desain Lainnya 2", src: "images/lainnya-2.jpg" },
      { title: "Desain Lainnya 3", src: "images/lainnya-3.jpg" },
      { title: "Desain Lainnya 4", src: "images/lainnya-4.jpg" }
    ]
  }
];

const viewCategories = document.getElementById("viewCategories");
const viewGallery = document.getElementById("viewGallery");
const categoryList = document.getElementById("categoryList");
const galleryList = document.getElementById("galleryList");
const galleryTitle = document.getElementById("galleryTitle");
const btnBack = document.getElementById("btnBack");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");
const btnOrderWA = document.getElementById("btnOrderWA");

// SVG Panah Oranye Melengkung
const arrowSVG = `
  <svg class="cat-arrow" viewBox="0 0 60 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 6C14 20 30 22 46 20L44 12L58 21L46 31L46 24C28 27 10 24 2 6Z" fill="#FF9F1C"/>
  </svg>
`;

// Render Halaman 1: Daftar Kategori
function renderCategories() {
  categoryList.innerHTML = "";
  CATALOG_DATA.forEach((cat) => {
    const row = document.createElement("div");
    row.className = "cat-row";
    row.innerHTML = `
      <div class="cat-label">
        <span>${cat.label}</span>
        ${arrowSVG}
      </div>
      <div class="cat-card">
        <img src="${cat.thumb}" alt="${cat.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="img-fallback" style="display:none;">
          <span>${cat.title}</span>
          <small>${cat.thumb}</small>
        </div>
      </div>
    `;
    row.addEventListener("click", () => openCategory(cat));
    categoryList.appendChild(row);
  });
}

// Buka Halaman 2: Galeri Kategori
function openCategory(cat) {
  galleryTitle.textContent = cat.title;
  galleryList.innerHTML = "";

  cat.items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "design-card";
    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="img-fallback" style="display:none;">
        <span>${item.title}</span>
        <small>${item.src}</small>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(item, cat.title));
    galleryList.appendChild(card);
  });

  viewCategories.classList.remove("active");
  viewGallery.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Kembali ke Daftar Kategori
btnBack.addEventListener("click", () => {
  viewGallery.classList.remove("active");
  viewCategories.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Buka Lightbox Perbesar Gambar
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

renderCategories();
