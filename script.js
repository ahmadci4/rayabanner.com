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

// 2. Accordion Interaction (Menjaga struktur horizontal di desktop & mobile)
const panels = document.querySelectorAll('.acc-panel');
panels.forEach((panel) => {
  const activatePanel = () => {
    panels.forEach((p) => p.classList.remove('active'));
    panel.classList.add('active');
  };
  panel.addEventListener('mouseenter', activatePanel);
  panel.addEventListener('click', activatePanel);
});

// 3. Scroll Reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.15 }
);
reveals.forEach((el) => observer.observe(el));

// 4. Kalkulator & Form Pemesanan WhatsApp
const serviceSelect = document.getElementById('serviceSelect');
const printFields = document.getElementById('printFields');
const designOptionField = document.getElementById('designOptionField');
const standFields = document.getElementById('standFields');
const bannerPanjang = document.getElementById('bannerPanjang');
const bannerLebar = document.getElementById('bannerLebar');
const bannerQty = document.getElementById('bannerQty');
const needDesign = document.getElementById('needDesign');
const standType = document.getElementById('standType');
const totalPriceDisplay = document.getElementById('totalPriceDisplay');
const priceNote = document.getElementById('priceNote');

const PRICES = {
  meterSpanduk: 35000,
  desainSpanduk: 15000,
  npwp: 100000,
  nib: 300000,
  proposal: 0, // Kustom / Sesuai kesepakatan
  webApp: 1000000
};

function selectServiceForCalc(serviceId) {
  serviceSelect.value = serviceId;
  updateCalcFields();
  document.getElementById('kalkulator').scrollIntoView({ behavior: 'smooth' });
}

function updateCalcFields() {
  const service = serviceSelect.value;

  if (service === 'spanduk' || service === 'baliho') {
    printFields.style.display = 'flex';
    designOptionField.style.display = 'block';
    standFields.style.display = 'none';
    priceNote.textContent = '*Harga: Rp35.000 / m² + Jasa Desain Rp15.000 per spanduk.';
  } else if (service === 'stand-banner') {
    printFields.style.display = 'none';
    designOptionField.style.display = 'none';
    standFields.style.display = 'block';
    priceNote.textContent = '*Termasuk tiang/stand portabel & cetak banner.';
  } else {
    printFields.style.display = 'none';
    designOptionField.style.display = 'none';
    standFields.style.display = 'none';

    if (service === 'npwp') {
      priceNote.textContent = '*Urus NPWP resmi + cetak menjadi kartu fisik.';
    } else if (service === 'nib') {
      priceNote.textContent = '*Penerbitan Nomor Induk Berusaha (NIB) resmi.';
    } else if (service === 'proposal') {
      priceNote.textContent = '*Estimasi mulai Rp150.000 (disesuaikan dengan ketebalan & kerumitan).';
    } else if (service === 'web-app') {
      priceNote.textContent = '*Estimasi mulai Rp1.000.000 tergantung fitur & tingkat kompleksitas.';
    }
  }

  calculatePrice();
}

function calculatePrice() {
  const service = serviceSelect.value;
  let total = 0;

  if (service === 'spanduk' || service === 'baliho') {
    const p = parseFloat(bannerPanjang.value) || 0;
    const l = parseFloat(bannerLebar.value) || 0;
    const qty = parseInt(bannerQty.value) || 1;
    const luas = p * l;
    
    let basePrice = luas * PRICES.meterSpanduk;
    if (needDesign.checked) {
      basePrice += PRICES.desainSpanduk;
    }
    total = Math.round(basePrice * qty);
  } else if (service === 'stand-banner') {
    total = parseInt(standType.value);
  } else if (service === 'npwp') {
    total = PRICES.npwp;
  } else if (service === 'nib') {
    total = PRICES.nib;
  } else if (service === 'web-app') {
    total = PRICES.webApp;
  } else if (service === 'proposal') {
    totalPriceDisplay.textContent = 'Hubungi WA (Custom)';
    return;
  }

  totalPriceDisplay.textContent = 'Rp' + total.toLocaleString('id-ID');
}

function sendToWhatsApp(event) {
  event.preventDefault();

  const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
  const serviceValue = serviceSelect.value;
  const custName = document.getElementById('custName').value.trim();
  const custPhone = document.getElementById('custPhone').value.trim();
  const notes = document.getElementById('orderNotes').value.trim();
  const estTotal = totalPriceDisplay.textContent;

  let detailOrder = '';

  if (serviceValue === 'spanduk' || serviceValue === 'baliho') {
    const p = bannerPanjang.value;
    const l = bannerLebar.value;
    const qty = bannerQty.value;
    const designNeeded = needDesign.checked ? 'Ya (+ Rp15.000)' : 'Tidak (Sudah ada file)';
    detailOrder = `\n- Ukuran: ${p}m x ${l}m\n- Jumlah: ${qty} Pcs\n- Jasa Desain: ${designNeeded}`;
  } else if (serviceValue === 'stand-banner') {
    const tipe = standType.options[standType.selectedIndex].text;
    detailOrder = `\n- Tipe: ${tipe}`;
  }

  const message = `*PESANAN BARU — RAYA BANNER*
----------------------------------------
*Nama Pemesan:* ${custName}
*No. HP / WA:* ${custPhone}
*Layanan:* ${serviceText}${detailOrder}
*Catatan:* ${notes ? notes : '-'}
----------------------------------------
*Estimasi Total Biaya:* ${estTotal}
----------------------------------------
Mohon diproses untuk konsultasi & konfirmasi selanjutnya. Terima kasih!`;

  const waUrl = `https://wa.me/6285956684081?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

// Inisialisasi awal
updateCalcFields();
