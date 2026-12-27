const WHATSAPP_NUMBER = "6285956684081";

// 1. Hero Theme Switcher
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

// 2. SCROLL REVEAL VARIATIF (ALA UNDANGAN DIGITAL)
function setupRichAnimations() {
  // Daftar pasangan selector + jenis animasi + jeda (delay)
  const animConfigs = [
    // Layanan (Header, Pills, Coverflow)
    { selector: ".gallery-eyebrow", effect: "anim-blur-up", delay: 0 },
    { selector: ".gallery-heading", effect: "anim-blur-up", delay: 120 },
    { selector: ".gallery-sub", effect: "anim-blur-up", delay: 220 },
    { selector: ".category-pills", effect: "anim-zoom-in", delay: 280 },
    { selector: ".coverflow-wrapper", effect: "anim-pop", delay: 320 },
    { selector: ".coverflow-controls", effect: "anim-blur-up", delay: 400 },

    // Workshop Desain Grafis (Teks dari kiri, Video efek tirai dari kanan)
    { selector: "#workshop .feature-row:not(.reverse) .feature-text", effect: "anim-left", delay: 100 },
    { selector: "#workshop .feature-row:not(.reverse) .feature-video-container", effect: "anim-curtain", delay: 200 },

    // Studio RAYA BANNER (Gambar zoom-out, Teks dari kanan)
    { selector: "#workshop .feature-row.reverse .feature-image", effect: "anim-zoom-out", delay: 100 },
    { selector: "#workshop .feature-row.reverse .feature-text", effect: "anim-right", delay: 220 },

    // Lokasi Maps
    { selector: ".map-header", effect: "anim-blur-up", delay: 100 },
    { selector: ".map-card", effect: "anim-zoom-in", delay: 220 },

    // Kenapa Memilih Kami (Teks + 3 kartu muncul bergantian)
    { selector: ".why-eyebrow", effect: "anim-blur-up", delay: 0 },
    { selector: ".why-section h2", effect: "anim-blur-up", delay: 120 },
    { selector: ".why-lead", effect: "anim-blur-up", delay: 220 }
  ];

  animConfigs.forEach(({ selector, effect, delay }) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.add("anim-item", effect);
      el.style.transitionDelay = `${delay}ms`;
    });
  });

  // 3 kartu keunggulan muncul satu per satu (staggered)
  document.querySelectorAll(".why-card").forEach((card, i) => {
    card.classList.add("anim-item", "anim-pop");
    card.style.transitionDelay = `${150 + i * 160}ms`;
  });

  // Observer untuk memicu animasi saat elemen masuk layar
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll(".anim-item").forEach((el) => animObserver.observe(el));

  // Pastikan section .reveal tetap langsung terlihat agar tidak dobel sembunyi
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

setupRichAnimations();


// 3. DAFTAR GAMBAR ASLI DI FOLDER images/
const ALL_EXISTING_IMAGES = [
  { title: "Spanduk Acara", src: "images/acara.jpg", service: "spanduk" },
  { title: "Baliho", src: "images/baliho.jpg", service: "baliho" },
  { title: "Spanduk Hari Besar", src: "images/haribesar.jpg", service: "spanduk" },
  { title: "Lainnya", src: "images/lainnya.jpg", service: "stand-banner" },
  { title: "Spanduk Pemilu", src: "images/pemilu.jpg", service: "baliho" },
  { title: "Spanduk", src: "images/spanduk.jpg", service: "spanduk" },
  { title: "Stand Banner", src: "images/stand-banner.jpg", service: "stand-banner" },
  { title: "Studio RAYA BANNER", src: "images/studio.jpg", service: "spanduk" },
  { title: "Spanduk UMKM", src: "images/umkm.jpg", service: "spanduk" },
  { title: "Pembuatan Website", src: "images/web-app.jpg", service: "web-app" }
];

const CATEGORIES = [
  { id: "semua", label: "Semua", prefix: null, baseImgs: ALL_EXISTING_IMAGES, service: "spanduk" },
  { id: "spanduk", label: "Spanduk", prefix: "ex-spanduk", baseImgs: [
    { title: "Spanduk", src: "images/spanduk.jpg", service: "spanduk" },
    { title: "Spanduk Acara", src: "images/acara.jpg", service: "spanduk" },
    { title: "Spanduk UMKM", src: "images/umkm.jpg", service: "spanduk" },
    { title: "Spanduk Hari Besar", src: "images/haribesar.jpg", service: "spanduk" },
    { title: "Spanduk Pemilu", src: "images/pemilu.jpg", service: "spanduk" }
  ], service: "spanduk" },
  { id: "baliho", label: "Baliho", prefix: "ex-baliho", baseImgs: [
    { title: "Baliho", src: "images/baliho.jpg", service: "baliho" },
    { title: "Baliho Pemilu", src: "images/pemilu.jpg", service: "baliho" },
    { title: "Baliho Acara", src: "images/acara.jpg", service: "baliho" }
  ], service: "baliho" },
  { id: "stand-banner", label: "Stand Banner", prefix: "ex-standbanner", baseImgs: [
    { title: "Stand Banner", src: "images/stand-banner.jpg", service: "stand-banner" },
    { title: "Lainnya", src: "images/lainnya.jpg", service: "stand-banner" }
  ], service: "stand-banner" },
  { id: "web-app", label: "Pembuatan Website", prefix: "ex-website", baseImgs: [
    { title: "Pembuatan Website", src: "images/web-app.jpg", service: "web-app" }
  ], service: "web-app" },
  { id: "npwp", label: "NPWP / NIB", prefix: "ex-npwp", baseImgs: [
    { title: "Layanan NPWP / NIB", src: "images/studio.jpg", service: "npwp" }
  ], service: "npwp" },
  { id: "proposal", label: "Proposal", prefix: "ex-proposal", baseImgs: [
    { title: "Pembuatan Proposal", src: "images/studio.jpg", service: "proposal" }
  ], service: "proposal" }
];

const categoryPills = document.getElementById("categoryPills");
const coverflowStage = document.getElementById("coverflowStage");
const coverflowCounter = document.getElementById("coverflowCounter");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
const btnOrderActive = document.getElementById("btnOrderActive");

let currentCategory = CATEGORIES[0];
let activeSlides = [];
let activeIndex = 0;

function checkImageExists(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

async function loadCategorySlides(cat) {
  const found = [...cat.baseImgs];
  if (cat.prefix) {
    for (let i = 1; i <= 20; i++) {
      const path = `images/${cat.prefix}${i}.jpg`;
      if (await checkImageExists(path)) {
        found.push({ title: `${cat.label} #${i}`, src: path, service: cat.service });
      }
    }
  }
  return found;
}

function renderPills() {
  categoryPills.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "pill-btn" + (cat.id === currentCategory.id ? " active" : "");
    btn.textContent = cat.label;
    btn.addEventListener("click", () => selectCategory(cat));
    categoryPills.appendChild(btn);
  });
}

async function selectCategory(cat) {
  currentCategory = cat;
  renderPills();
  activeSlides = await loadCategorySlides(cat);
  activeIndex = Math.min(2, Math.floor(activeSlides.length / 2));
  renderCoverflow();
}

function renderCoverflow() {
  coverflowStage.innerHTML = "";
  const total = activeSlides.length;

  activeSlides.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "cf-card " + getPositionClass(idx, activeIndex, total);
    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}">
      <div class="cf-card-zoom">&#x26F6;</div>
      <div class="cf-card-badge">${item.title}</div>
    `;
    card.addEventListener("click", () => {
      if (idx === activeIndex) {
        openLightbox(item, currentCategory);
      } else {
        activeIndex = idx;
        updateCoverflowPositions();
      }
    });
    coverflowStage.appendChild(card);
  });

  coverflowCounter.textContent = `${activeIndex + 1} / ${total}`;
}

function updateCoverflowPositions() {
  const cards = coverflowStage.querySelectorAll(".cf-card");
  const total = cards.length;
  cards.forEach((card, idx) => {
    card.className = "cf-card " + getPositionClass(idx, activeIndex, total);
  });
  coverflowCounter.textContent = `${activeIndex + 1} / ${total}`;
}

function getPositionClass(idx, active, total) {
  if (idx === active) return "pos-center";
  if (total === 1) return "pos-hidden";
  const diff = (idx - active + total) % total;
  if (diff === 1) return "pos-right-1";
  if (diff === total - 1) return "pos-left-1";
  if (diff === 2 && total >= 4) return "pos-right-2";
  if (diff === total - 2 && total >= 4) return "pos-left-2";
  return "pos-hidden";
}

prevSlideBtn.addEventListener("click", () => {
  if (!activeSlides.length) return;
  activeIndex = (activeIndex - 1 + activeSlides.length) % activeSlides.length;
  updateCoverflowPositions();
});

nextSlideBtn.addEventListener("click", () => {
  if (!activeSlides.length) return;
  activeIndex = (activeIndex + 1) % activeSlides.length;
  updateCoverflowPositions();
});

btnOrderActive.addEventListener("click", () => {
  const currentItem = activeSlides[activeIndex];
  openOrderModal(currentItem ? currentItem.service : currentCategory.service, currentItem ? currentItem.title : currentCategory.label);
});

// 4. FULLSCREEN LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const btnOrderFromLightbox = document.getElementById("btnOrderFromLightbox");
let lightboxSelection = null;

function openLightbox(item, category) {
  lightboxSelection = { item, category };
  lightboxImg.src = item.src;
  lightboxCaption.textContent = item.title;
  lightbox.classList.add("open");
}
function closeLightbox() { lightbox.classList.remove("open"); }
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
btnOrderFromLightbox.addEventListener("click", () => {
  if (!lightboxSelection) return;
  closeLightbox();
  openOrderModal(lightboxSelection.item.service || lightboxSelection.category.service, lightboxSelection.item.title);
});

// 5. FORM PEMESANAN MENGAMBANG & KALKULATOR (Dukung m, cm, mm)
const orderModal = document.getElementById("orderModal");
const serviceSelect = document.getElementById("serviceSelect");
const printFields = document.getElementById("printFields");
const standQtyField = document.getElementById("standQtyField");
const designToggleWrap = document.getElementById("designToggleWrap");
const btnToggleDesign = document.getElementById("btnToggleDesign");
const toggleDesignText = document.getElementById("toggleDesignText");
const bannerPanjang = document.getElementById("bannerPanjang");
const bannerLebar = document.getElementById("bannerLebar");
const unitPanjang = document.getElementById("unitPanjang");
const unitLebar = document.getElementById("unitLebar");
const bannerQty = document.getElementById("bannerQty");
const standQty = document.getElementById("standQty");
const totalPriceDisplay = document.getElementById("totalPriceDisplay");
const priceNote = document.getElementById("priceNote");
const selectedTemplateBox = document.getElementById("selectedTemplateBox");
const selectedTemplateLabel = document.getElementById("selectedTemplateLabel");

let selectedTemplateName = "";
let includeDesignFee = false;

const PRICES = {
  meterSpanduk: 35000,
  desainSpanduk: 15000,
  standBanner: 120000,
  npwp: 100000,
  nib: 300000,
  proposal: 300000,
  webApp: 1000000
};

function setSize(p, up = "m", l = 1, ul = "m") {
  bannerPanjang.value = p;
  unitPanjang.value = up;
  bannerLebar.value = l;
  unitLebar.value = ul;
  calculatePrice();
}

function toMeter(nilai, satuan) {
  if (satuan === "cm") return nilai / 100;
  if (satuan === "mm") return nilai / 1000;
  return nilai;
}

function openOrderModal(serviceId = "spanduk", templateLabel = "") {
  serviceSelect.value = serviceId;
  if (templateLabel) {
    selectedTemplateName = templateLabel;
    selectedTemplateLabel.textContent = `Contoh Desain: ${templateLabel}`;
    selectedTemplateBox.style.display = "flex";
  } else if (!selectedTemplateName) {
    selectedTemplateBox.style.display = "none";
  }
  updateCalcFields();
  orderModal.classList.add("open");
}

function closeOrderModal() { orderModal.classList.remove("open"); }
orderModal.addEventListener("click", (e) => { if (e.target === orderModal) closeOrderModal(); });
function clearSelectedTemplate() { selectedTemplateName = ""; selectedTemplateBox.style.display = "none"; }

function toggleDesignFee() {
  includeDesignFee = !includeDesignFee;
  if (includeDesignFee) {
    btnToggleDesign.classList.add("active");
    toggleDesignText.textContent = "✓ Jasa Desain Ditambahkan (+Rp15.000) — Tekan untuk batal";
  } else {
    btnToggleDesign.classList.remove("active");
    toggleDesignText.textContent = "+ Tambah Jasa Desain (Belum punya desain) — Rp15.000";
  }
  calculatePrice();
}

function updateCalcFields() {
  const service = serviceSelect.value;
  if (service === "spanduk" || service === "baliho") {
    printFields.style.display = "block";
    standQtyField.style.display = "none";
    designToggleWrap.style.display = "block";
  } else if (service === "stand-banner") {
    printFields.style.display = "none";
    standQtyField.style.display = "flex";
    designToggleWrap.style.display = "block";
  } else {
    printFields.style.display = "none";
    standQtyField.style.display = "none";
    designToggleWrap.style.display = "none";
  }
  calculatePrice();
}

function calculatePrice() {
  const service = serviceSelect.value;
  let total = 0;

  if (service === "spanduk" || service === "baliho") {
    const pMeter = toMeter(parseFloat(bannerPanjang.value) || 0, unitPanjang.value);
    const lMeter = toMeter(parseFloat(bannerLebar.value) || 0, unitLebar.value);
    const qty = parseInt(bannerQty.value) || 1;
    let hargaPerPcs = pMeter * lMeter * PRICES.meterSpanduk;
    if (includeDesignFee) hargaPerPcs += PRICES.desainSpanduk;
    total = Math.round(hargaPerPcs * qty);
    priceNote.textContent = includeDesignFee
      ? `*Luas ${(pMeter * lMeter).toFixed(3)} m² | Cetak Rp35.000/m² + Desain Rp15.000.`
      : `*Luas ${(pMeter * lMeter).toFixed(3)} m² | Cetak Rp35.000/m² (belum termasuk desain).`;
  } else if (service === "stand-banner") {
    const qty = parseInt(standQty.value) || 1;
    total = (PRICES.standBanner + (includeDesignFee ? PRICES.desainSpanduk : 0)) * qty;
    priceNote.textContent = includeDesignFee
      ? "*Stand Banner Rp120.000 + Jasa Desain Rp15.000."
      : "*Stand Banner Rp120.000 / unit (belum termasuk jasa desain).";
  } else if (service === "npwp") {
    total = PRICES.npwp;
    priceNote.textContent = "*Urus NPWP resmi + cetak jadi kartu fisik.";
  } else if (service === "nib") {
    total = PRICES.nib;
    priceNote.textContent = "*Penerbitan Nomor Induk Berusaha (NIB) resmi.";
  } else if (service === "proposal") {
    priceNote.textContent = "*Mulai Rp300.000 tergantung kerumitan & ketebalan.";
    totalPriceDisplay.textContent = "Mulai Rp300.000";
    return;
  } else if (service === "web-app") {
    priceNote.textContent = "*Mulai Rp1.000.000 tergantung fitur.";
    totalPriceDisplay.textContent = "Mulai Rp1.000.000";
    return;
  }

  totalPriceDisplay.textContent = "Rp" + total.toLocaleString("id-ID");
}

function sendToWhatsApp(event) {
  event.preventDefault();
  const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
  const serviceValue = serviceSelect.value;
  const custName = document.getElementById("custName").value.trim();
  const custPhone = document.getElementById("custPhone").value.trim();
  const notes = document.getElementById("orderNotes").value.trim();
  const estTotal = totalPriceDisplay.textContent;

  let detailOrder = selectedTemplateName ? `\n- Contoh Desain: ${selectedTemplateName}` : "";
  if (serviceValue === "spanduk" || serviceValue === "baliho") {
    detailOrder += `\n- Ukuran: ${bannerPanjang.value} ${unitPanjang.value} x ${bannerLebar.value} ${unitLebar.value}\n- Jumlah: ${bannerQty.value} Pcs\n- Jasa Desain: ${includeDesignFee ? "Ya (+Rp15.000)" : "Tidak (Punya file sendiri)"}`;
  } else if (serviceValue === "stand-banner") {
    detailOrder += `\n- Jumlah: ${standQty.value} Unit\n- Jasa Desain: ${includeDesignFee ? "Ya (+Rp15.000)" : "Tidak"}`;
  }

  const msg = `*PESANAN BARU — RAYA BANNER*
----------------------------
*Nama:* ${custName}
*No. HP:* ${custPhone}
*Layanan:* ${serviceText}${detailOrder}
*Catatan:* ${notes || "-"}
----------------------------
*Estimasi Total:* ${estTotal}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

selectCategory(CATEGORIES[0]);
updateCalcFields();
// 6. MODE DISPLAY / VIDEO OTOMATIS UNTUK LAYAR STUDIO
let isDisplayPlaying = false;
let displayScrollTimer = null;
let displayPauseTimer = null;
let galleryAutoTimer = null;

function toggleDisplayMode() {
  const btn = document.getElementById("btnDisplayMode");
  const icon = document.getElementById("displayModeIcon");
  const text = document.getElementById("displayModeText");

  if (!isDisplayPlaying) {
    isDisplayPlaying = true;
    btn.classList.add("playing");
    icon.textContent = "❚❚";
    text.textContent = "Stop";

    // Masuk fullscreen (jika didukung browser)
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    // Geser otomatis galeri layanan setiap 3.5 detik
    galleryAutoTimer = setInterval(() => {
      if (activeSlides.length > 1) {
        activeIndex = (activeIndex + 1) % activeSlides.length;
        updateCoverflowPositions();
      }
    }, 3500);

    // Mulai auto-scroll mulus dari atas
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(startAutoScrollLoop, 1200);
  } else {
    stopDisplayMode();
  }
}

function startAutoScrollLoop() {
  if (!isDisplayPlaying) return;
  clearInterval(displayScrollTimer);

  displayScrollTimer = setInterval(() => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 2) {
      // Sampai paling bawah: jeda 4 detik lalu ulang dari atas
      clearInterval(displayScrollTimer);
      displayPauseTimer = setTimeout(() => {
        if (!isDisplayPlaying) return;
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(startAutoScrollLoop, 2000);
      }, 4000);
    } else {
      window.scrollBy(0, 1); // kecepatan scroll: 1 = pelan & mulus, 2 = lebih cepat
    }
  }, 18);
}

function stopDisplayMode() {
  isDisplayPlaying = false;
  clearInterval(displayScrollTimer);
  clearTimeout(displayPauseTimer);
  clearInterval(galleryAutoTimer);

  const btn = document.getElementById("btnDisplayMode");
  const icon = document.getElementById("displayModeIcon");
  const text = document.getElementById("displayModeText");
  if (btn) btn.classList.remove("playing");
  if (icon) icon.textContent = "▶";
  if (text) text.textContent = "Play Display";

  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

// Otomatis berhenti kalau user keluar fullscreen pakai tombol ESC
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && isDisplayPlaying) {
    stopDisplayMode();
  }
});

