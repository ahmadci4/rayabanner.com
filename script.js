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
  const animConfigs = [
    { selector: ".gallery-eyebrow", effect: "anim-blur-up", delay: 0 },
    { selector: ".gallery-heading", effect: "anim-blur-up", delay: 100 },
    { selector: ".gallery-sub", effect: "anim-blur-up", delay: 180 },
    { selector: ".category-pills", effect: "anim-zoom-in", delay: 220 },
    { selector: ".coverflow-wrapper", effect: "anim-pop", delay: 260 },
    { selector: ".coverflow-controls", effect: "anim-blur-up", delay: 320 },

    { selector: ".other-header", effect: "anim-blur-up", delay: 100 },

    { selector: "#workshop .feature-row:not(.reverse) .feature-text", effect: "anim-left", delay: 100 },
    { selector: "#workshop .feature-row:not(.reverse) .feature-video-container", effect: "anim-zoom-in", delay: 180 },

    { selector: "#workshop .feature-row.reverse .feature-image", effect: "anim-zoom-out", delay: 100 },
    { selector: "#workshop .feature-row.reverse .feature-text", effect: "anim-right", delay: 200 },

    { selector: ".map-header", effect: "anim-blur-up", delay: 100 },
    { selector: ".map-card", effect: "anim-zoom-in", delay: 200 },

    { selector: ".why-eyebrow", effect: "anim-blur-up", delay: 0 },
    { selector: ".why-section h2", effect: "anim-blur-up", delay: 100 },
    { selector: ".why-lead", effect: "anim-blur-up", delay: 180 }
  ];

  animConfigs.forEach(({ selector, effect, delay }) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.add("anim-item", effect);
      el.style.transitionDelay = `${delay}ms`;
    });
  });

  document.querySelectorAll(".other-card").forEach((card, i) => {
    card.classList.add("anim-item", "anim-pop");
    card.style.transitionDelay = `${100 + i * 120}ms`;
  });

  document.querySelectorAll(".why-card").forEach((card, i) => {
    card.classList.add("anim-item", "anim-pop");
    card.style.transitionDelay = `${120 + i * 140}ms`;
  });

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".anim-item").forEach((el) => animObserver.observe(el));
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}
setupRichAnimations();

// 3. KATEGORI LAYANAN CETAK (COVERFLOW -> KLIK MUNCUL DAFTAR DESAIN MENURUN)
// Semua gambar sudah menggunakan CDN Cloudinary yang dioptimasi (f_auto,q_auto,w_600)
const PRINT_CATEGORIES = [
  {
    id: "spanduk-umkm",
    label: "Spanduk UMKM",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513784/Gemini_Generated_Image_3_ukaoip.jpg",
    prefix: "ex-umkm",
    service: "spanduk"
  },
  {
    id: "spanduk-acara",
    label: "Spanduk Acara",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513819/Gemini_Generated_Image_4_i8nsux.jpg",
    prefix: "ex-acara",
    service: "spanduk"
  },
  {
    id: "spanduk-haribesar",
    label: "Spanduk Hari Besar",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513803/Gemini_Generated_Image_5_rlpvpf.jpg",
    prefix: "ex-haribesar",
    service: "spanduk"
  },
  {
    id: "spanduk-pemilu",
    label: "Spanduk Pemilu",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513809/Gemini_Generated_Image_6_amh1o9.jpg",
    prefix: "ex-pemilu",
    service: "baliho"
  },
  {
    id: "spanduk-lainnya",
    label: "Spanduk Lainnya",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513785/Gemini_Generated_Image_7_xwspk4.jpg",
    prefix: "ex-spanduk",
    service: "spanduk"
  },
  {
    id: "baliho",
    label: "Baliho",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513796/Gemini_Generated_Image_8_z90dcs.jpg",
    prefix: "ex-baliho",
    service: "baliho"
  },
  {
    id: "stand-banner",
    label: "Stand Banner",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798515205/Gemini_Generated_Image_13_bduoln.jpg",
    prefix: "ex-standbanner",
    service: "stand-banner"
  },
  {
    id: "website",
    label: "Website & Web App",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798514399/Gemini_Generated_Image_11_usz4lg.jpg",
    prefix: "ex-website",
    service: "web-app"
  },
  {
    id: "npwp",
    label: "Jasa NPWP",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513797/Gemini_Generated_Image_12_zq1xzb.jpg",
    prefix: "ex-npwp",
    service: "npwp"
  },
  {
    id: "nib",
    label: "Jasa NIB",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513788/Gemini_Generated_Image_10_w9z72i.jpg",
    prefix: "ex-nib",
    service: "nib"
  },
  {
    id: "proposal",
    label: "Jasa Proposal",
    cover: "https://res.cloudinary.com/dsup83qpv/image/upload/f_auto,q_auto,w_600/v1798513785/Gemini_Generated_Image_9_gqdms5.jpg",
    prefix: "ex-proposal",
    service: "proposal"
  }
];

const categoryPills = document.getElementById("categoryPills");
const coverflowStage = document.getElementById("coverflowStage");
const coverflowCounter = document.getElementById("coverflowCounter");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
const btnViewDesigns = document.getElementById("btnViewDesigns");

const designListSection = document.getElementById("designListSection");
const designListTitle = document.getElementById("designListTitle");
const designListContainer = document.getElementById("designListContainer");
const btnOrderFromList = document.getElementById("btnOrderFromList");

let activeIndex = 0;

function checkImageExists(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

function renderPills() {
  categoryPills.innerHTML = "";
  PRINT_CATEGORIES.forEach((cat, idx) => {
    const btn = document.createElement("button");
    btn.className = "pill-btn" + (idx === activeIndex ? " active" : "");
    btn.textContent = cat.label;
    btn.addEventListener("click", () => {
      activeIndex = idx;
      updateCoverflowPositions();
      openDesignList(cat);
    });
    categoryPills.appendChild(btn);
  });
}

function renderCoverflow() {
  coverflowStage.innerHTML = "";
  const total = PRINT_CATEGORIES.length;

  PRINT_CATEGORIES.forEach((cat, idx) => {
    const card = document.createElement("div");
    card.className = "cf-card " + getPositionClass(idx, activeIndex, total);
    card.innerHTML = `
      <img src="${cat.cover}" alt="${cat.label}" loading="lazy">
      <div class="cf-card-zoom">Lihat Desain</div>
      <div class="cf-card-badge">${cat.label}</div>
    `;
    card.addEventListener("click", () => {
      if (idx === activeIndex) {
        openDesignList(cat);
      } else {
        activeIndex = idx;
        updateCoverflowPositions();
      }
    });
    coverflowStage.appendChild(card);
  });

  coverflowCounter.textContent = `${activeIndex + 1} / ${total}`;
  renderPills();
}

function updateCoverflowPositions() {
  const cards = coverflowStage.querySelectorAll(".cf-card");
  const total = cards.length;
  cards.forEach((card, idx) => {
    card.className = "cf-card " + getPositionClass(idx, activeIndex, total);
  });
  coverflowCounter.textContent = `${activeIndex + 1} / ${total}`;
  document.querySelectorAll(".pill-btn").forEach((b, i) => {
    b.classList.toggle("active", i === activeIndex);
  });
}

function getPositionClass(idx, active, total) {
  if (idx === active) return "pos-center";
  const diff = (idx - active + total) % total;
  if (diff === 1) return "pos-right-1";
  if (diff === total - 1) return "pos-left-1";
  if (diff === 2 && total >= 4) return "pos-right-2";
  if (diff === total - 2 && total >= 4) return "pos-left-2";
  return "pos-hidden";
}

prevSlideBtn.addEventListener("click", () => {
  activeIndex = (activeIndex - 1 + PRINT_CATEGORIES.length) % PRINT_CATEGORIES.length;
  updateCoverflowPositions();
});

nextSlideBtn.addEventListener("click", () => {
  activeIndex = (activeIndex + 1) % PRINT_CATEGORIES.length;
  updateCoverflowPositions();
});

btnViewDesigns.addEventListener("click", () => {
  openDesignList(PRINT_CATEGORIES[activeIndex]);
});

// Buka Daftar Desain Menurun ke Bawah
async function openDesignList(cat) {
  designListTitle.textContent = `Daftar Desain ${cat.label}`;
  designListContainer.innerHTML = `<p style="color:#64748b; padding:18px;">Memuat contoh desain...</p>`;
  designListSection.style.display = "block";
  btnOrderFromList.onclick = () => openOrderModal(cat.service, cat.label);

  // Scroll halus ke daftar desain
  setTimeout(() => {
    designListSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);

  const items = [{ title: `${cat.label} — Utama`, src: cat.cover, service: cat.service }];
  // Otomatis deteksi file tambahan ex-[prefix]1.jpg s/d 20.jpg di folder images/
  for (let i = 1; i <= 20; i++) {
    const path = `images/${cat.prefix}${i}.jpg`;
    if (await checkImageExists(path)) {
      items.push({ title: `${cat.label} #${i}`, src: path, service: cat.service });
    }
  }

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
}

function closeDesignList() {
  designListSection.style.display = "none";
}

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
    priceNote.textContent = "*Mulai Rp1.000.000 tergantung fitur (via semetonweb.store).";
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

renderCoverflow();
updateCalcFields();

// 6. MODE DISPLAY / VIDEO OTOMATIS (IKON SAJA, KHUSUS DESKTOP)
let isDisplayPlaying = false;
let displayScrollTimer = null;
let displayPauseTimer = null;
let galleryAutoTimer = null;

function toggleDisplayMode() {
  const btn = document.getElementById("btnDisplayMode");
  const icon = document.getElementById("displayModeIcon");

  if (!isDisplayPlaying) {
    isDisplayPlaying = true;
    btn.classList.add("playing");
    icon.textContent = "❚❚";

    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    galleryAutoTimer = setInterval(() => {
      activeIndex = (activeIndex + 1) % PRINT_CATEGORIES.length;
      updateCoverflowPositions();
    }, 3500);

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
      clearInterval(displayScrollTimer);
      displayPauseTimer = setTimeout(() => {
        if (!isDisplayPlaying) return;
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(startAutoScrollLoop, 2000);
      }, 4000);
    } else {
      window.scrollBy(0, 1);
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
  if (btn) btn.classList.remove("playing");
  if (icon) icon.textContent = "▶";

  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && isDisplayPlaying) {
    stopDisplayMode();
  }
});
