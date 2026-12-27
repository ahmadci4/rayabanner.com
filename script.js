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

// 2. Accordion Horizontal Interaction
const panels = document.querySelectorAll('.acc-panel');
panels.forEach((panel) => {
  const activate = () => {
    panels.forEach((p) => p.classList.remove('active'));
    panel.classList.add('active');
  };
  panel.addEventListener('mouseenter', activate);
  panel.addEventListener('click', activate);
});

// 3. Scroll Reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 4. Data Kategori Desain (Sesuai nama file di screenshot GitHub Anda)
const CATALOG_DATA = [
  {
    id: "acara",
    title: "Spanduk Acara",
    bg: "images/acara.jpg",
    items: [
      { title: "Spanduk Acara — Utama", src: "images/acara.jpg", service: "spanduk" }
    ]
  },
  {
    id: "pemilu",
    title: "Spanduk Pemilu",
    bg: "images/pemilu.jpg",
    items: [
      { title: "Spanduk Pemilu — Utama", src: "images/pemilu.jpg", service: "baliho" }
    ]
  },
  {
    id: "umkm",
    title: "Spanduk UMKM",
    bg: "images/umkm.jpg",
    items: [
      { title: "Spanduk UMKM — Utama", src: "images/umkm.jpg", service: "spanduk" }
    ]
  },
  {
    id: "haribesar",
    title: "Spanduk Hari Besar",
    bg: "images/haribesar.jpg",
    items: [
      { title: "Spanduk Hari Besar — Utama", src: "images/haribesar.jpg", service: "spanduk" }
    ]
  },
  {
    id: "lainnya",
    title: "Dan Lain Lain",
    bg: "images/lainnya.jpg",
    items: [
      { title: "Desain Lainnya — Utama", src: "images/lainnya.jpg", service: "stand-banner" }
    ]
  }
];

const drawer = document.getElementById("categoryDrawer");
const drawerBg = document.getElementById("drawerBg");
const drawerTabs = document.getElementById("drawerTabs");
const drawerGrid = document.getElementById("drawerGrid");
const drawerTitle = document.getElementById("drawerTitle");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const btnOrderFromLightbox = document.getElementById("btnOrderFromLightbox");

let currentLightboxItem = null;
let selectedTemplateName = "";
let includeDesignFee = false;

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
  drawerBg.style.backgroundImage = `url('${cat.bg}')`;
  drawerGrid.innerHTML = "";

  cat.items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "design-card";
    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}">
      <div class="design-card-label">${item.title}</div>
    `;
    card.addEventListener("click", () => openLightbox(item, cat.title));
    drawerGrid.appendChild(card);
  });
}

function openLightbox(item, categoryName) {
  currentLightboxItem = { ...item, categoryName };
  lightboxImg.src = item.src;
  lightboxCaption.textContent = `${categoryName} — ${item.title}`;
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

btnOrderFromLightbox.addEventListener("click", () => {
  if (!currentLightboxItem) return;
  selectedTemplateName = `${currentLightboxItem.categoryName} (${currentLightboxItem.title})`;
  closeLightbox();
  closeCategoryDrawer();
  openOrderModal(currentLightboxItem.service || "spanduk", selectedTemplateName);
});

// 5. Floating Order Modal & Kalkulator (Jasa Desain Terpisah)
const orderModal = document.getElementById("orderModal");
const serviceSelect = document.getElementById("serviceSelect");
const printFields = document.getElementById("printFields");
const designToggleWrap = document.getElementById("designToggleWrap");
const btnToggleDesign = document.getElementById("btnToggleDesign");
const toggleDesignText = document.getElementById("toggleDesignText");
const standFields = document.getElementById("standFields");
const bannerPanjang = document.getElementById("bannerPanjang");
const bannerLebar = document.getElementById("bannerLebar");
const bannerQty = document.getElementById("bannerQty");
const standType = document.getElementById("standType");
const totalPriceDisplay = document.getElementById("totalPriceDisplay");
const priceNote = document.getElementById("priceNote");
const selectedTemplateBox = document.getElementById("selectedTemplateBox");
const selectedTemplateLabel = document.getElementById("selectedTemplateLabel");

const PRICES = {
  meterSpanduk: 35000,
  desainSpanduk: 15000,
  npwp: 100000,
  nib: 300000,
  webApp: 1000000
};

function openOrderModal(serviceId = "spanduk", templateLabel = "") {
  serviceSelect.value = serviceId;
  if (templateLabel) {
    selectedTemplateName = templateLabel;
    selectedTemplateLabel.textContent = `Template: ${templateLabel}`;
    selectedTemplateBox.style.display = "flex";
  } else if (!selectedTemplateName) {
    selectedTemplateBox.style.display = "none";
  }
  updateCalcFields();
  orderModal.classList.add("open");
}

function closeOrderModal() {
  orderModal.classList.remove("open");
}

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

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
    printFields.style.display = "flex";
    designToggleWrap.style.display = "block";
    standFields.style.display = "none";
  } else if (service === "stand-banner") {
    printFields.style.display = "none";
    designToggleWrap.style.display = "block";
    standFields.style.display = "block";
  } else {
    printFields.style.display = "none";
    designToggleWrap.style.display = "none";
    standFields.style.display = "none";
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
    total = parseInt(standType.value) + (includeDesignFee ? PRICES.desainSpanduk : 0);
    priceNote.textContent = includeDesignFee
      ? "*Termasuk tiang, cetak & jasa desain Rp15.000."
      : "*Termasuk tiang & cetak (belum termasuk jasa desain).";
  } else if (service === "npwp") {
    total = PRICES.npwp;
    priceNote.textContent = "*Urus NPWP resmi + cetak jadi kartu fisik.";
  } else if (service === "nib") {
    total = PRICES.nib;
    priceNote.textContent = "*Penerbitan Nomor Induk Berusaha (NIB) resmi.";
  } else if (service === "web-app") {
    total = PRICES.webApp;
    priceNote.textContent = "*Estimasi mulai Rp1.000.000 sesuai fitur.";
  } else if (service === "proposal") {
    totalPriceDisplay.textContent = "Hubungi WA (Custom)";
    priceNote.textContent = "*Biaya menyesuaikan ketebalan & kebutuhan proposal.";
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

  let detailOrder = selectedTemplateName ? `\n- Template: ${selectedTemplateName}` : "";

  if (serviceValue === "spanduk" || serviceValue === "baliho") {
    detailOrder += `\n- Ukuran: ${bannerPanjang.value}m x ${bannerLebar.value}m\n- Jumlah: ${bannerQty.value} Pcs\n- Jasa Desain: ${includeDesignFee ? "Ya (+Rp15.000)" : "Tidak (Punya file sendiri)"}`;
  } else if (serviceValue === "stand-banner") {
    detailOrder += `\n- Tipe: ${standType.options[standType.selectedIndex].text}\n- Jasa Desain: ${includeDesignFee ? "Ya (+Rp15.000)" : "Tidak"}`;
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

updateCalcFields();
