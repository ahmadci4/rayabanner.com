/* =====================================================================
   RAYA BANNER — SCRIPT.JS (Versi Modal Instan + Cloudinary Optimized)
   ===================================================================== */

const WHATSAPP_NUMBER = "6285956684081";

// 1. DAFTAR KATEGORI & CONTOH DESAIN (Cloudinary Direct + Auto Optimize)
const PRINT_CATEGORIES = [
  {
    id: "spanduk-umkm",
    label: "Spanduk UMKM",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513784/Gemini_Generated_Image_3_ukaoip.jpg",
    service: "spanduk",
    examples: [
      {
        title: "Ngemil Yuk — Camilan Pedas",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518592/ngemil_yitfnw.jpg"
      },
      {
        title: "ZFresh — Minuman Segar",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518531/jus_khyu3s.jpg"
      },
      {
        title: "Warung Makan — Menu Lengkap",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518527/warung_makan_2_usd1nz.jpg"
      },
      {
        title: "Mie Ayam & Bakso Wonogiri",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518526/bakso_rg7dms.jpg"
      },
      {
        title: "Sarapan Pagi Bu Tika",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518525/warung_makan_tn8us9.jpg"
      }
    ]
  },
  {
    id: "spanduk-acara",
    label: "Spanduk Acara",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513819/Gemini_Generated_Image_4_i8nsux.jpg",
    service: "spanduk",
    examples: [
      {
        title: "Workshop Persiapan PKL & Kerja",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518956/workshop2_vpuml3.jpg"
      },
      {
        title: "Class Meeting SMKN 1 Bayan",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518951/clas_meeting_xudk7e.jpg"
      },
      {
        title: "Workshop Pemuda & Kapasitas",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518948/workshop_bqi2ws.jpg"
      },
      {
        title: "Super Youth — Kegiatan Pemuda",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518947/super_youth_urekjk.jpg"
      },
      {
        title: "Goes To Campus SMAN 1 Bayan",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798518946/goes_to_kampus_fz5zm0.jpg"
      }
    ]
  },
  {
    id: "spanduk-haribesar",
    label: "Spanduk Hari Besar",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513803/Gemini_Generated_Image_5_rlpvpf.jpg",
    service: "spanduk",
    examples: []
  },
  {
    id: "spanduk-pemilu",
    label: "Spanduk Pemilu",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513809/Gemini_Generated_Image_6_amh1o9.jpg",
    service: "baliho",
    examples: []
  },
  {
    id: "spanduk-lainnya",
    label: "Spanduk Lainnya",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513785/Gemini_Generated_Image_7_xwspk4.jpg",
    service: "spanduk",
    examples: []
  },
  {
    id: "baliho",
    label: "Baliho",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513796/Gemini_Generated_Image_8_z90dcs.jpg",
    service: "baliho",
    examples: []
  },
  {
    id: "stand-banner",
    label: "Stand Banner",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798515205/Gemini_Generated_Image_13_bduoln.jpg",
    service: "stand-banner",
    examples: []
  },
  {
    id: "website",
    label: "Website & Web App",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798514399/Gemini_Generated_Image_11_usz4lg.jpg",
    service: "web-app",
    examples: []
  },
  {
    id: "npwp",
    label: "Jasa NPWP",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513797/Gemini_Generated_Image_12_zq1xzb.jpg",
    service: "npwp",
    examples: []
  },
  {
    id: "nib",
    label: "Jasa NIB",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513788/Gemini_Generated_Image_10_w9z72i.jpg",
    service: "nib",
    examples: []
  },
  {
    id: "proposal",
    label: "Jasa Proposal",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513785/Gemini_Generated_Image_9_gqdms5.jpg",
    service: "proposal",
    examples: []
  }
];

// 2. AMBIL ELEMEN DOM
const categoryPills = document.getElementById("categoryPills");
const coverflowStage = document.getElementById("coverflowStage");
const coverflowCounter = document.getElementById("coverflowCounter");
const btnPrevCard = document.getElementById("btnPrevCard");
const btnNextCard = document.getElementById("btnNextCard");
const btnOrderActive = document.getElementById("btnOrderActive");

const designListSection = document.getElementById("designListSection");
const designListTitle = document.getElementById("designListTitle");
const designListContainer = document.getElementById("designListContainer");
const btnOrderFromList = document.getElementById("btnOrderFromList");

let activeIndex = 0;

// 3. RENDER PILLS & COVERFLOW
function initGallery() {
  if (!categoryPills || !coverflowStage) return;

  categoryPills.innerHTML = "";
  coverflowStage.innerHTML = "";

  PRINT_CATEGORIES.forEach((cat, idx) => {
    // Tombol kategori (pills)
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "pill-btn" + (idx === activeIndex ? " active" : "");
    pill.textContent = cat.label;
    pill.addEventListener("click", () => {
      activeIndex = idx;
      updateCoverflow();
      openDesignList(cat);
    });
    categoryPills.appendChild(pill);

    // Kartu coverflow
    const card = document.createElement("div");
    card.className = "cf-card";
    card.innerHTML = `
      <img src="${cat.cover}" alt="${cat.label}" loading="lazy">
      <div class="cf-card-badge">${cat.label}</div>
      <div class="cf-card-zoom">Lihat Desain</div>
    `;
    card.addEventListener("click", () => {
      if (idx === activeIndex) {
        openDesignList(cat);
      } else {
        activeIndex = idx;
        updateCoverflow();
      }
    });
    coverflowStage.appendChild(card);
  });

  updateCoverflow();
}

function updateCoverflow() {
  const total = PRINT_CATEGORIES.length;
  const pills = categoryPills ? categoryPills.querySelectorAll(".pill-btn") : [];
  const cards = coverflowStage ? coverflowStage.querySelectorAll(".cf-card") : [];

  pills.forEach((p, i) => p.classList.toggle("active", i === activeIndex));

  cards.forEach((card, i) => {
    card.className = "cf-card";
    let diff = i - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    if (diff === 0) card.classList.add("pos-center");
    else if (diff === -1) card.classList.add("pos-left-1");
    else if (diff === 1) card.classList.add("pos-right-1");
    else if (diff === -2) card.classList.add("pos-left-2");
    else if (diff === 2) card.classList.add("pos-right-2");
    else card.classList.add("pos-hidden");
  });

  if (coverflowCounter) {
    coverflowCounter.textContent = `${activeIndex + 1} / ${total} — ${PRINT_CATEGORIES[activeIndex].label}`;
  }

  if (btnOrderActive) {
    const activeCat = PRINT_CATEGORIES[activeIndex];
    btnOrderActive.onclick = () => openOrderModal(activeCat.service, activeCat.label);
  }
}

if (btnPrevCard) {
  btnPrevCard.addEventListener("click", () => {
    activeIndex = (activeIndex - 1 + PRINT_CATEGORIES.length) % PRINT_CATEGORIES.length;
    updateCoverflow();
  });
}

if (btnNextCard) {
  btnNextCard.addEventListener("click", () => {
    activeIndex = (activeIndex + 1) % PRINT_CATEGORIES.length;
    updateCoverflow();
  });
}

// 4. MODAL DAFTAR DESAIN (Muncul Instan Tanpa Scroll)
function openDesignList(cat) {
  if (!designListSection || !designListContainer) return;

  if (designListTitle) {
    designListTitle.textContent = `Daftar Desain ${cat.label}`;
  }

  if (btnOrderFromList) {
    btnOrderFromList.onclick = () => {
      closeDesignList();
      openOrderModal(cat.service, cat.label);
    };
  }

  const items = [
    { title: `${cat.label} — Utama`, src: cat.cover, service: cat.service },
    ...(cat.examples || []).map((ex) => ({ ...ex, service: cat.service }))
  ];

  designListContainer.innerHTML = "";
  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "dl-item";
    div.innerHTML = `
      <img src="${item.src}" alt="${item.title}" loading="lazy">
      <div class="dl-item-footer">
        <span>${item.title}</span>
        <span>Klik untuk memperbesar</span>
      </div>
    `;
    div.addEventListener("click", () => openLightbox(item, cat));
    designListContainer.appendChild(div);
  });

  designListSection.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeDesignList() {
  if (!designListSection) return;
  designListSection.classList.remove("open");
  document.body.style.overflow = "";
}

// 5. LIGHTBOX ZOOM GAMBAR (Aman jika elemen belum ada)
function openLightbox(item, cat) {
  const lb = document.getElementById("imageLightbox") || document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lightboxImg");
  const lbCaption = document.getElementById("lightboxCaption");

  if (lb && lbImg) {
    lbImg.src = item.src;
    if (lbCaption) lbCaption.textContent = item.title || cat.label;
    lb.classList.add("open");
    lb.style.display = "flex";
  } else {
    window.open(item.src, "_blank");
  }
}

function closeLightbox() {
  const lb = document.getElementById("imageLightbox") || document.getElementById("lightboxModal");
  if (lb) {
    lb.classList.remove("open");
    lb.style.display = "none";
  }
}

// 6. ORDER VIA WHATSAPP
function openOrderModal(service, label) {
  const modal = document.getElementById("orderModal");
  if (modal) {
    modal.classList.add("open");
    const select = document.getElementById("orderService") || modal.querySelector("select");
    if (select && service) select.value = service;
    return;
  }

  const text = encodeURIComponent(
    `Halo RAYA BANNER, saya mau pesan *${label || service}*. Mohon info harga dan prosesnya.`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
}

// 7. TUTUP MODAL DENGAN TOMBOL ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeDesignList();
  }
});

// 8. JALANKAN SAAT HALAMAN SIAP
document.addEventListener("DOMContentLoaded", initGallery);
