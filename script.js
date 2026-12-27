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

// 2. Scroll Reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 3. KATEGORI LAYANAN & AUTO-SCAN FILE ex-[kategori]1.jpg s/d 20.jpg
const CATEGORIES = [
  { id: "spanduk", label: "Spanduk", prefix: "ex-spanduk", baseImg: "images/spanduk.jpg", service: "spanduk" },
  { id: "baliho", label: "Baliho", prefix: "ex-baliho", baseImg: "images/baliho.jpg", service: "baliho" },
  { id: "stand-banner", label: "Stand Banner", prefix: "ex-standbanner", baseImg: "images/stand-banner.jpg", service: "stand-banner" },
  { id: "web-app", label: "Pembuatan Website", prefix: "ex-website", baseImg: "images/web-app.jpg", service: "web-app" },
  { id: "npwp", label: "NPWP / NIB", prefix: "ex-npwp", baseImg: "images/npwp-nib.jpg", service: "npwp" },
  { id: "proposal", label: "Proposal", prefix: "ex-proposal", baseImg: "images/proposal.jpg", service: "proposal" }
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
  const found = [];
  // Gambar utama kategori selalu tampil
  if (await checkImageExists(cat.baseImg)) {
    found.push({ title: `${cat.label} — Utama`, src: cat.baseImg });
  }
  // Otomatis cari ex-[prefix]1.jpg s/d ex-[prefix]20.jpg tanpa edit kode!
  for (let i = 1; i <= 20; i++) {
    const path = `images/${cat.prefix}${i}.jpg`;
    const exists = await checkImageExists(path);
    if (exists) {
      found.push({ title: `${cat.label} #${i}`, src: path });
    }
  }
  // Fallback jika file belum ada sama sekali
  if (found.length === 0) {
    found.push({ title: `${cat.label}`, src: "images/studio.jpg" });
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
  activeIndex = 0;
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
  openOrderModal(currentCategory.service, currentItem ? currentItem.title : currentCategory.label);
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

function closeLightbox() {
  lightbox.classList.remove("open");
}

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

btnOrderFromLightbox.addEventListener("click", () => {
  if (!lightboxSelection) return;
  closeLightbox();
  openOrderModal(lightboxSelection.category.service, lightboxSelection.item.title);
});

// 5. FORM PEMESANAN MENGAMBANG & KALKULATOR
const orderModal = document.getElementById("orderModal");
const serviceSelect = document.getElementById("serviceSelect");
const printFields = document.getElementById("printFields");
const standQtyField = document.getElementById("standQtyField");
const designToggleWrap = document.getElementById("designToggleWrap");
const btnToggleDesign = document.getElementById("btnToggleDesign");
const toggleDesignText = document.getElementById("toggleDesignText");
const bannerPanjang = document.getElementById("bannerPanjang");
const bannerLebar = document.getElementById("bannerLebar");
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

function setSize(p, l) {
  bannerPanjang.value = p;
  bannerLebar.value = l;
  calculatePrice();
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

function clearSelectedTemplate() {
  selectedTemplateName = "";
  selectedTemplateBox.style.display = "none";
}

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
    const p = parseFloat(bannerPanjang.value) || 0;
    const l = parseFloat(bannerLebar.value) || 0;
    const qty = parseInt(bannerQty.value) || 1;
    let hargaPerPcs = p * l * PRICES.meterSpanduk;
    if (includeDesignFee) hargaPerPcs += PRICES.desainSpanduk;
    total = Math.round(hargaPerPcs * qty);
    priceNote.textContent = includeDesignFee
      ? "*Cetak Rp35.000/m² + Jasa Desain Rp15.000."
      : "*Hanya biaya cetak Rp35.000/m² (belum termasuk jasa desain).";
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
    total = PRICES.proposal;
    priceNote.textContent = "*Mulai Rp300.000 tergantung kerumitan & ketebalan.";
    totalPriceDisplay.textContent = "Mulai Rp300.000";
    return;
  } else if (service === "web-app") {
    total = PRICES.webApp;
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
    detailOrder += `\n- Ukuran: ${bannerPanjang.value}m x ${bannerLebar.value}m\n- Jumlah: ${bannerQty.value} Pcs\n- Jasa Desain: ${includeDesignFee ? "Ya (+Rp15.000)" : "Tidak (Punya file sendiri)"}`;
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

// Inisialisasi Awal
selectCategory(CATEGORIES[0]);
updateCalcFields();
