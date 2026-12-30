/* =====================================================================
   RAYA BANNER — SCRIPT.JS (Full Sync: Modal Instan + Cloudinary + WA)
   ===================================================================== */

const WHATSAPP_NUMBER = "6285956684081";

// 1. DAFTAR KATEGORI & CONTOH DESAIN (KHUSUS CETAK — Cloudinary Direct + Auto Optimize)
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
    examples: [
      {
        title: "Spanduk Selamat Hari Guru",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601856/Gemini_Generated_Image_15_yyxnvm.jpg"
      },
      {
        title: "Spanduk Dirgahayu RI Ke-81",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601845/Gemini_Generated_Image_16_xy6ryw.jpg"
      },
      {
        title: "Spanduk Hari Santri Nasional 2026",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601850/Gemini_Generated_Image_17_wsikjr.jpg"
      },
      {
        title: "Spanduk Hari Lahir Pancasila",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601844/Gemini_Generated_Image_18_jyurnj.jpg"
      },
      {
        title: "Spanduk Idul Fitri 1 Syawal 1446 H",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601841/Gemini_Generated_Image_19_xuyakv.jpg"
      }
    ]
  },
  {
    id: "spanduk-pemilu",
    label: "Spanduk Pemilu",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513809/Gemini_Generated_Image_6_amh1o9.jpg",
    service: "baliho",
    examples: [
      {
        title: "Desain Spanduk Pemilu #1",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599495/pemilu_kpjtby.jpg"
      },
      {
        title: "Desain Spanduk Pemilu #2",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599512/pemilu2_yv2c4u.jpg"
      },
      {
        title: "Desain Spanduk Pemilu #3",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599493/pemilu3_ae4cdx.jpg"
      },
      {
        title: "Desain Spanduk Pemilu #4",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599491/pemilu4_dharwy.jpg"
      },
      {
        title: "Desain Spanduk Pemilu #5",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599494/pemilu5_swwd0x.jpg"
      }
    ]
  },
  {
    id: "spanduk-lainnya",
    label: "Spanduk Lainnya",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513785/Gemini_Generated_Image_7_xwspk4.jpg",
    service: "spanduk",
    examples: [
      {
        title: "Desain Spanduk Lainnya #1",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798598978/lainnya1_ezgvhd.jpg"
      },
      {
        title: "Desain Spanduk Lainnya #2",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798598978/lainnya2_roypzs.jpg"
      },
      {
        title: "Desain Spanduk Lainnya #3",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798598978/lainnya3_wt4wue.jpg"
      },
      {
        title: "Desain Spanduk Lainnya #4",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798598976/lainnya4_fzodsj.jpg"
      },
      {
        title: "Desain Spanduk Lainnya #5",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798598992/lainnya5_o55p2f.jpg"
      }
    ]
  },
  {
    id: "baliho",
    label: "Baliho",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513796/Gemini_Generated_Image_8_z90dcs.jpg",
    service: "baliho",
    examples: [
      {
        title: "Desain Baliho #1",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599386/baliho1_dbmkvu.jpg"
      },
      {
        title: "Desain Baliho #2",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599396/baliho2_nqa0fy.jpg"
      },
      {
        title: "Desain Baliho #3",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599386/baliho3_ysoqyl.jpg"
      },
      {
        title: "Desain Baliho #4",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599396/baliho4_qsyq8e.jpg"
      },
      {
        title: "Desain Baliho #5",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798599391/baliho5_bggtru.jpg"
      }
    ]
  },
  {
    id: "stand-banner",
    label: "Stand Banner",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798515205/Gemini_Generated_Image_13_bduoln.jpg",
    service: "stand-banner",
    examples: [
      {
        title: "Stand Banner Chicken Burger",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601840/Gemini_Generated_Image_20_igm2ca.jpg"
      },
      {
        title: "Stand Banner Travel Wisata",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601838/Gemini_Generated_Image_21_aemsfj.jpg"
      },
      {
        title: "Stand Banner AgriNova Palm' Or",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601844/Gemini_Generated_Image_22_r7hxky.jpg"
      },
      {
        title: "Stand Banner Zizy Fresh",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601837/Gemini_Generated_Image_23_j554mi.jpg"
      },
      {
        title: "Stand Banner Delicious Pizza",
        src: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_800/v1798601836/Gemini_Generated_Image_24_lqhlpu.jpg"
      }
    ]
  }
];

// 2. VARIABEL GLOBAL & ELEMEN DOM
let activeIndex = 0;
let includeDesignFee = false;
let selectedTemplateName = "";
let displayModeInterval = null;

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

// 3. HERO SWATCHES (Ganti Tema Warna & Teks Hero)
function initHeroSwatches() {
  const hero = document.getElementById("hero");
  const bgText = document.getElementById("heroBgText");
  const title = document.getElementById("heroTitle");
  const subtitle = document.getElementById("heroSubtitle");
  const swatches = document.querySelectorAll(".swatch");

  swatches.forEach((sw) => {
    sw.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");

      const theme = sw.dataset.theme;
      if (hero) {
        hero.classList.remove("theme-blue", "theme-darkblue", "theme-orange", "theme-violet");
        hero.classList.add(theme);
      }
      if (bgText) bgText.textContent = sw.dataset.bgtext || "RAYA";
      if (title) title.innerHTML = sw.dataset.title || "";
      if (subtitle) subtitle.textContent = sw.dataset.sub || "";
    });
  });
}

// 4. RENDER PILLS & COVERFLOW GALLERY
function initGallery() {
  if (!categoryPills || !coverflowStage) return;

  categoryPills.innerHTML = "";
  coverflowStage.innerHTML = "";

  PRINT_CATEGORIES.forEach((cat, idx) => {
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

// 5. MODAL DAFTAR DESAIN (Muncul Instan Tanpa Scroll)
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

// 6. FULLSCREEN LIGHTBOX
function openLightbox(item, cat) {
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCaption = document.getElementById("lightboxCaption");
  const btnOrder = document.getElementById("btnOrderFromLightbox");

  if (!lb || !lbImg) return;
  lbImg.src = item.src;
  if (lbCaption) lbCaption.textContent = item.title || cat.label;
  if (btnOrder) {
    btnOrder.onclick = () => {
      closeLightbox();
      closeDesignList();
      openOrderModal(cat.service, item.title);
    };
  }
  lb.classList.add("open");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (lb) lb.classList.remove("open");
}

// 7. MODAL PEMESANAN & KALKULATOR OTOMATIS
function openOrderModal(service, templateName = "") {
  const modal = document.getElementById("orderModal");
  const select = document.getElementById("serviceSelect");
  if (!modal || !select) return;

  if (service) select.value = service;
  if (templateName) {
    selectedTemplateName = templateName;
    const box = document.getElementById("selectedTemplateBox");
    const lbl = document.getElementById("selectedTemplateLabel");
    if (box && lbl) {
      lbl.textContent = `Contoh Desain: ${templateName}`;
      box.style.display = "flex";
    }
  }
  updateCalcFields();
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  if (modal) modal.classList.remove("open");
  document.body.style.overflow = "";
}

function clearSelectedTemplate() {
  selectedTemplateName = "";
  const box = document.getElementById("selectedTemplateBox");
  if (box) box.style.display = "none";
}

function setSize(p, up, l, ul) {
  document.getElementById("bannerPanjang").value = p;
  document.getElementById("unitPanjang").value = up;
  document.getElementById("bannerLebar").value = l;
  document.getElementById("unitLebar").value = ul;
  calculatePrice();
}

function toMeter(val, unit) {
  const n = parseFloat(val) || 0;
  if (unit === "cm") return n / 100;
  if (unit === "mm") return n / 1000;
  return n;
}

function updateCalcFields() {
  const service = document.getElementById("serviceSelect").value;
  const printFields = document.getElementById("printFields");
  const standQtyField = document.getElementById("standQtyField");
  const designToggleWrap = document.getElementById("designToggleWrap");

  const isPrintArea = service === "spanduk" || service === "baliho";
  printFields.style.display = isPrintArea ? "block" : "none";
  standQtyField.style.display = service === "stand-banner" ? "block" : "none";
  designToggleWrap.style.display = (isPrintArea || service === "stand-banner") ? "block" : "none";

  calculatePrice();
}

function toggleDesignFee() {
  includeDesignFee = !includeDesignFee;
  const btn = document.getElementById("btnToggleDesign");
  const txt = document.getElementById("toggleDesignText");
  btn.classList.toggle("active", includeDesignFee);
  txt.textContent = includeDesignFee
    ? "✓ Jasa Desain Ditambahkan — Rp15.000"
    : "+ Tambah Jasa Desain (Belum punya desain) — Rp15.000";
  calculatePrice();
}

function formatRupiah(num) {
  return "Rp" + Math.round(num).toLocaleString("id-ID");
}

function calculatePrice() {
  const service = document.getElementById("serviceSelect").value;
  const display = document.getElementById("totalPriceDisplay");
  const note = document.getElementById("priceNote");

  let total = 0;
  let noteText = "";

  if (service === "spanduk" || service === "baliho") {
    const p = toMeter(document.getElementById("bannerPanjang").value, document.getElementById("unitPanjang").value);
    const l = toMeter(document.getElementById("bannerLebar").value, document.getElementById("unitLebar").value);
    const qty = parseInt(document.getElementById("bannerQty").value, 10) || 1;
    const area = p * l;
    total = area * 35000 * qty + (includeDesignFee ? 15000 : 0);
    noteText = `*Luas ${area.toFixed(3)} m² × ${qty} pcs | Cetak Rp35.000/m²${includeDesignFee ? " + Desain Rp15.000" : " (belum termasuk desain)"}.`;
  } else if (service === "stand-banner") {
    const qty = parseInt(document.getElementById("standQty").value, 10) || 1;
    total = qty * 120000 + (includeDesignFee ? 15000 : 0);
    noteText = `*${qty} unit × Rp120.000${includeDesignFee ? " + Desain Rp15.000" : ""}.`;
  } else if (service === "web-app") {
    total = 1000000;
    noteText = "*Harga mulai dari Rp1.000.000 (menyesuaikan fitur di semetonweb.store).";
  } else if (service === "npwp") {
    total = 100000;
    noteText = "*Sudah termasuk jasa pendaftaran resmi + cetak kartu fisik.";
  } else if (service === "nib") {
    total = 300000;
    noteText = "*Penerbitan NIB resmi OSS.";
  } else if (service === "proposal") {
    total = 300000;
    noteText = "*Harga mulai dari Rp300.000 (menyesuaikan ketebalan & riset).";
  }

  display.textContent = formatRupiah(total);
  note.textContent = noteText;
}

function sendToWhatsApp(e) {
  e.preventDefault();
  const serviceSelect = document.getElementById("serviceSelect");
  const serviceLabel = serviceSelect.options[serviceSelect.selectedIndex].text;
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const notes = document.getElementById("orderNotes").value.trim();
  const total = document.getElementById("totalPriceDisplay").textContent;
  const noteDetail = document.getElementById("priceNote").textContent;

  let message = `Halo *RAYA BANNER*, saya mau pesan:\n\n`;
  message += `*Layanan:* ${serviceLabel}\n`;
  if (selectedTemplateName) {
    message += `*Contoh Desain:* ${selectedTemplateName}\n`;
  }
  message += `*Estimasi:* ${total}\n${noteDetail}\n\n`;
  message += `*Nama:* ${name}\n*No. WA:* ${phone}\n`;
  if (notes) message += `*Catatan:* ${notes}\n`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  closeOrderModal();
}

// 8. MODE DISPLAY STUDIO (Auto-slide di Desktop)
function toggleDisplayMode() {
  const btn = document.getElementById("btnDisplayMode");
  const icon = document.getElementById("displayModeIcon");
  if (displayModeInterval) {
    clearInterval(displayModeInterval);
    displayModeInterval = null;
    btn.classList.remove("playing");
    icon.textContent = "▶";
  } else {
    displayModeInterval = setInterval(() => {
      activeIndex = (activeIndex + 1) % PRINT_CATEGORIES.length;
      updateCoverflow();
    }, 3500);
    btn.classList.add("playing");
    icon.textContent = "❚❚";
  }
}

// 9. SCROLL REVEAL
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => obs.observe(el));
}

// 10. KEYBOARD SHORTCUT & START
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeDesignList();
    closeOrderModal();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  initHeroSwatches();
  initGallery();
  initReveal();
  calculatePrice();
});

// 11. POP-UP POSTER LOMBA (Muncul 7 detik setelah dibuka, 1x per sesi)
function closeContestPopup() {
  const popup = document.getElementById("contestPopup");
  if (popup) popup.classList.remove("open");
}

function initContestPopup() {
  if (sessionStorage.getItem("rb_contest_popup_shown")) return;
  setTimeout(() => {
    const popup = document.getElementById("contestPopup");
    if (popup) {
      popup.classList.add("open");
      sessionStorage.setItem("rb_contest_popup_shown", "1");
    }
  }, 7000);
}

// 12. KIRIM PENDAFTARAN LOMBA KE WHATSAPP
function submitContestForm(e) {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const origin = document.getElementById("cOrigin").value.trim() || "-";
  const tool = document.getElementById("cTool").value;
  const link = document.getElementById("cLink").value.trim();

  let msg = `Halo *RAYA BANNER*, saya mau daftar *Lomba Desain Poster Promosi*:\n\n`;
  msg += `*Nama:* ${name}\n`;
  msg += `*No. WA:* ${phone}\n`;
  msg += `*Asal / Instansi:* ${origin}\n`;
  msg += `*Tools:* ${tool}\n`;
  msg += `*Link Karya:* ${link}\n\n`;
  msg += `Terima kasih!`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  e.target.reset();
}

// 13. TOGGLE NAVBAR KE KIRI
function toggleNavbar() {
  const wrapper = document.querySelector(".nav-wrapper");
  if (wrapper) wrapper.classList.toggle("open");
}

// Tutup navbar otomatis setelah salah satu link diklik
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      const wrapper = document.querySelector(".nav-wrapper");
      if (wrapper) wrapper.classList.remove("open");
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  initContestPopup();
});

// 14. DUKUNGAN TOMBOL "BACK" DI HP (Tutup Modal, Bukan Keluar Website)
function pushModalHistory(modalName) {
  if (history.state?.rbModal !== modalName) {
    history.pushState({ rbModal: modalName }, "");
  }
}

// Intercept saat membuka modal/pop-up agar masuk ke history browser
const _origOpenDesignList = openDesignList;
openDesignList = function (cat) {
  pushModalHistory("designList");
  _origOpenDesignList(cat);
};

const _origOpenLightbox = openLightbox;
openLightbox = function (item, cat) {
  pushModalHistory("lightbox");
  _origOpenLightbox(item, cat);
};

const _origOpenOrderModal = openOrderModal;
openOrderModal = function (service, templateName = "") {
  pushModalHistory("orderModal");
  _origOpenOrderModal(service, templateName);
};

const _origInitContestPopup = initContestPopup;
initContestPopup = function () {
  if (sessionStorage.getItem("rb_contest_popup_shown")) return;
  setTimeout(() => {
    const popup = document.getElementById("contestPopup");
    if (popup) {
      pushModalHistory("contestPopup");
      popup.classList.add("open");
      sessionStorage.setItem("rb_contest_popup_shown", "1");
    }
  }, 7000);
};

// Saat tombol "Back" di HP ditekan
window.addEventListener("popstate", () => {
  const lb = document.getElementById("lightbox");
  const dl = document.getElementById("designListSection");
  const om = document.getElementById("orderModal");
  const cp = document.getElementById("contestPopup");

  if (lb && lb.classList.contains("open")) {
    closeLightbox();
    return;
  }
  if (cp && cp.classList.contains("open")) {
    closeContestPopup();
    return;
  }
  if (om && om.classList.contains("open")) {
    closeOrderModal();
    return;
  }
  if (dl && dl.classList.contains("open")) {
    closeDesignList();
    return;
  }
});

// 15. SWIPE KIRI/KANAN DI HP UNTUK COVERFLOW GALLERY
function initCoverflowSwipe() {
  const stage = document.getElementById("coverflowStage");
  if (!stage) return;

  let startX = 0;
  let endX = 0;

  stage.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    const diff = endX - startX;

    // Minimal geser 40px biar tidak ketuker dengan klik biasa
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        // Geser ke kiri -> Next
        activeIndex = (activeIndex + 1) % PRINT_CATEGORIES.length;
      } else {
        // Geser ke kanan -> Prev
        activeIndex = (activeIndex - 1 + PRINT_CATEGORIES.length) % PRINT_CATEGORIES.length;
      }
      updateCoverflow();
    }
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  initCoverflowSwipe();
});
