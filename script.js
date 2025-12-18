/* =========================================
   DATABASE MATERIAL SHIELDING
   ========================================= */
const materialDB = {
    // --- LOGAM BERAT (High Z) ---
    lead:       { name: "Timbal (Pb)", density: 11.34, color: "#546e7a", type: "metal" },
    tungsten:   { name: "Tungsten (Wolfram)", density: 19.25, color: "#37474f", type: "metal" },
    uranium:    { name: "Depleted Uranium (DU)", density: 19.1, color: "#1b5e20", type: "metal" }, // Hijau gelap (simbolik)
    gold:       { name: "Emas (Au)", density: 19.3, color: "#ffb300", type: "metal" },
    iron:       { name: "Besi / Baja (Fe)", density: 7.87, color: "#5d4037", type: "metal" },
    copper:     { name: "Tembaga (Cu)", density: 8.96, color: "#d84315", type: "metal" },
    tin:        { name: "Timah Putih (Sn)", density: 7.31, color: "#b0bec5", type: "metal" },
    aluminum:   { name: "Aluminium (Al)", density: 2.70, color: "#cfd8dc", type: "metal" },

    // --- BETON & KONSTRUKSI ---
    concrete:   { name: "Beton Biasa (Std)", density: 2.35, color: "#9e9e9e", type: "concrete" },
    barite:     { name: "Beton Barite (High Density)", density: 3.50, color: "#8d6e63", type: "concrete" }, // Untuk Bunker
    magnetite:  { name: "Beton Magnetite", density: 3.80, color: "#4e342e", type: "concrete" },
    brick:      { name: "Batu Bata Merah", density: 1.90, color: "#c62828", type: "concrete" },

    // --- KACA (Hot Cell Windows) ---
    lglass_std: { name: "Kaca Timbal (Std)", density: 2.50, color: "rgba(255, 235, 59, 0.6)", type: "glass" },
    lglass_hi:  { name: "Kaca Timbal (Hi-Density)", density: 5.20, color: "rgba(255, 193, 7, 0.8)", type: "glass" },

    // --- MATERIAL RINGAN / ORGANIK ---
    water:      { name: "Air (H₂O)", density: 1.0, color: "rgba(33, 150, 243, 0.5)", type: "liquid" },
    plastic:    { name: "Plastik / Acrylic", density: 1.18, color: "rgba(255, 255, 255, 0.8)", type: "polymer" },
    poly:       { name: "Polyethylene (Borated)", density: 0.95, color: "#f5f5f5", type: "polymer" }, // Shield Neutron
    wood:       { name: "Kayu (Oak)", density: 0.70, color: "#795548", type: "organic" },
    paraffin:   { name: "Lilin Paraffin", density: 0.90, color: "#fff9c4", type: "organic" },
    air:        { name: "Udara (1 atm)", density: 0.0012, color: "transparent", type: "gas" }
};
/* =========================================
   DATABASE ISOTOP LENGKAP
   Gamma Constant (Γ) approx unit: µSv.m²/h/GBq
   ========================================= */
const isotopeDB = {
    "Am-241": {
        name: "Americium-241",
        halflife: "~432 tahun",
        radType: "Alpha (α) Dominan + Gamma Lemah",
        energy: 0.060, gammaConst: 3.3,
        uses: "Sumber ionisasi smoke detector, gauge industri, kalibrator.",
        form: "Jumlah kecil dalam smoke detector (~0.9–1 µCi).",
        notes: "Banyak negara mengatur limbah/penanganan; EPA membahas penggunaan di smoke detectors."
    },
    "C-14": {
        name: "Carbon-14",
        halflife: "~5,730 tahun",
        radType: "Beta (β-) Low Energy",
        energy: 0.0, gammaConst: 0.0,
        uses: "Penanggalan radiokarbon, tracer biologis/lingkungan.",
        form: "Biasanya sebagai CO2 atau label biomolekul.",
        notes: "Umum di penelitian arkeologi. Shielding pakai plastik (hindari timbal karena Bremsstrahlung)."
    },
    "Co-60": {
        name: "Cobalt-60",
        halflife: "5.27 tahun",
        radType: "Gamma (γ) Energi Tinggi + Beta",
        energy: 1.25, gammaConst: 305,
        uses: "Iradiasi industri (sterilisasi), radioterapi, kalibrator.",
        form: "Sealed source dalam iradiator (GBq -> TBq).",
        notes: "Salah satu sumber gamma paling umum. Butuh shielding sangat tebal."
    },
    "Cs-137": {
        name: "Cesium-137",
        halflife: "30.17 tahun",
        radType: "Beta (β-) + Gamma (0.662 MeV)",
        energy: 0.662, gammaConst: 78,
        uses: "Kalibrator instrumen, level/density gauge.",
        form: "Sealed sources (pellets/keramik). Aktivitas MBq hingga TBq.",
        notes: "Berisiko tinggi jika hilang (security concern). Isu kontaminasi lingkungan."
    },
    "Cf-252": {
        name: "Californium-252",
        halflife: "2.645 tahun",
        radType: "Neutron Spontan + Gamma",
        energy: 2.1, gammaConst: 20, 
        uses: "Sumber neutron (PGNAA), start-up reaktor, well logging.",
        form: "Sealed sources (µg–mg level).",
        notes: "Sangat bernilai dan diatur ketat. Butuh moderator neutron (paraffin/air) + timbal."
    },
    "F-18": {
        name: "Fluorine-18",
        halflife: "~110 menit",
        radType: "Positron (β+) -> Annihilation Gamma",
        energy: 0.511, gammaConst: 135,
        uses: "PET Imaging diagnostik (18F-FDG).",
        form: "Radiopharmaceutical cair (MBq-GBq).",
        notes: "Rantai pasokan sensitif karena waktu paruh sangat pendek (produksi di Cyclotron RS)."
    },
    "Au-198": {
        name: "Gold-198",
        halflife: "~2.7 hari",
        radType: "Beta + Gamma",
        energy: 0.412, gammaConst: 56,
        uses: "Terapi dan tracer penelitian.",
        form: "Colloidal gold atau seeds.",
        notes: "Digunakan dalam brachytherapy spesifik."
    },
    "I-125": {
        name: "Iodine-125",
        halflife: "~59.4 hari",
        radType: "Gamma Rendah / X-rays",
        energy: 0.035, gammaConst: 35,
        uses: "Brachytherapy (prostate seeds), lab labeling.",
        form: "Sealed seeds atau cair.",
        notes: "Energi rendah, shielding tipis sudah cukup."
    },
    "I-131": {
        name: "Iodine-131",
        halflife: "8.02 hari",
        radType: "Beta + Gamma",
        energy: 0.364, gammaConst: 52,
        uses: "Terapi tiroid (kanker/hipertiroid), tracer.",
        form: "Kapsul oral/larutan. Aktivitas MBq hingga GBq.",
        notes: "Pasien terapi harus diisolasi. Limbah pasien radioaktif."
    },
    "Ir-192": {
        name: "Iridium-192",
        halflife: "~74 hari",
        radType: "Gamma (γ)",
        energy: 0.38, gammaConst: 113,
        uses: "Radiografi industri (NDT welds), Brachytherapy.",
        form: "Sealed sources (pellets) di kamera gamma (pigtail).",
        notes: "Sering muncul dalam laporan kehilangan sumber (bahaya sekuriti)."
    },
    "Kr-85": {
        name: "Krypton-85",
        halflife: "~10.76 tahun",
        radType: "Beta + Gamma (Gas)",
        energy: 0.514, gammaConst: 1.2,
        uses: "Flow/level detector, lampu discharge.",
        form: "Gas dalam tabung tertutup.",
        notes: "Pengendalian berbeda karena bentuk gas."
    },
    "Mo-99": {
        name: "Molybdenum-99",
        halflife: "~66 jam",
        radType: "Beta (Decay ke Tc-99m)",
        energy: 0.74, gammaConst: 25,
        uses: "Produksi generator Tc-99m.",
        form: "Kolom alumina dalam generator.",
        notes: "Gangguan produksi Mo-99 berdampak global pada medis."
    },
    "P-32": {
        name: "Phosphorus-32",
        halflife: "14.29 hari",
        radType: "Beta (β-) Energi Menengah",
        energy: 0.0, gammaConst: 0.0,
        uses: "Tracer biomedis, terapi hematologi.",
        form: "Larutan injeksi.",
        notes: "Diatur ketat di laboratorium klinis. Shielding plastik/acrylic."
    },
    "Pu-238": {
        name: "Plutonium-238",
        halflife: "~87.7 tahun",
        radType: "Alpha (Panas)",
        energy: 0.0, gammaConst: 0.1, 
        uses: "Sumber panas RTG (Spacecraft).",
        form: "Keramik oksida pelet.",
        notes: "Digunakan NASA. Sangat toksik jika terinhalasi."
    },
    "Ra-226": {
        name: "Radium-226",
        halflife: "~1600 tahun",
        radType: "Alpha + Gamma (via daughters)",
        energy: 0.8, gammaConst: 223,
        uses: "Historis (cat bercahaya), terapi lama.",
        form: "Garam radium.",
        notes: "Limbah berumur panjang, menghasilkan gas Radon berbahaya."
    },
    "Sr-90": {
        name: "Strontium-90",
        halflife: "~29 tahun",
        radType: "Beta (β-)",
        energy: 0.0, gammaConst: 0.0,
        uses: "RTG sumber panas, terapi mata.",
        form: "Strontium titanate.",
        notes: "Produk fisi reaktor. Perhatian lingkungan."
    },
    "Tc-99m": {
        name: "Technetium-99m",
        halflife: "6.01 jam",
        radType: "Gamma Murni",
        energy: 0.140, gammaConst: 19.5,
        uses: "Radiopharmaceutical imaging (Jantung, Tulang).",
        form: "Cairan elusi dari generator.",
        notes: "Isotop medis paling banyak dipakai. Rantai pasokan krusial."
    },
    "H-3": {
        name: "Tritium (H-3)",
        halflife: "12.32 tahun",
        radType: "Beta Low Energy",
        energy: 0.0, gammaConst: 0.0,
        uses: "Self-luminous (jam tangan, exit sign), fusi.",
        form: "Gas atau air tritiated.",
        notes: "Beta sangat lemah, tidak tembus kulit."
    },
    "Ba-133": {
        name: "Barium-133",
        halflife: "10.5 tahun",
        radType: "Gamma (Low Energy)",
        energy: 0.356, gammaConst: 65, 
        uses: "Standar kalibrasi detektor gamma, pengganti I-131 simulasi.",
        form: "Sealed source (button/rod).",
        notes: "Sering digunakan untuk kalibrasi dose calibrator di RS."
    },
    "Cr-51": {
        name: "Chromium-51",
        halflife: "27.7 hari",
        radType: "Gamma (Capture Electron)",
        energy: 0.320, gammaConst: 4.8,
        uses: "Labeling sel darah merah (volume darah), survival study.",
        form: "Larutan injeksi (Sodium chromate).",
        notes: "Energi gamma rendah, efisiensi deteksi tinggi."
    },
    "Ga-67": {
        name: "Gallium-67",
        halflife: "3.26 hari",
        radType: "Gamma",
        energy: 0.093, gammaConst: 22, // Multi-peak (93, 184, 300 keV)
        uses: "Pencitraan tumor dan infeksi (SPECT).",
        form: "Gallium citrate.",
        notes: "Mulai digantikan oleh PET scan (F-18), tapi masih dipakai."
    },
    "In-111": {
        name: "Indium-111",
        halflife: "2.8 hari",
        radType: "Gamma",
        energy: 0.245, gammaConst: 84,
        uses: "Labeling sel darah putih (leukosit) untuk deteksi infeksi.",
        form: "Indium chloride / Oxine.",
        notes: "Sangat penting untuk melacak lokasi infeksi tersembunyi."
    },
    "Lu-177": {
        name: "Lutetium-177",
        halflife: "6.65 hari",
        radType: "Beta (Terapi) + Gamma (Pencitraan)",
        energy: 0.208, gammaConst: 7.0, // Gamma component
        uses: "Theranostics (Terapi Kanker Prostat/Neuroendokrin).",
        form: "Peptida terlabel (misal: Lu-177 PSMA).",
        notes: "Isotop 'Bintang' saat ini di kedokteran nuklir modern."
    },
    "Na-22": {
        name: "Sodium-22",
        halflife: "2.6 tahun",
        radType: "Positron (β+) + Gamma Tinggi",
        energy: 1.275, gammaConst: 320, // High gamma + annihilation
        uses: "Sumber kalibrasi standar (Positron & Gamma).",
        form: "Sealed source plastik/epoxy.",
        notes: "Energi gamma 1.27 MeV sangat keras, mirip Co-60."
    },
    "Se-75": {
        name: "Selenium-75",
        halflife: "119.8 hari",
        radType: "Gamma (Multi-energi)",
        energy: 0.265, gammaConst: 50,
        uses: "Radiografi Industri (NDT) untuk pipa tipis.",
        form: "Sealed source (pellet) ukuran kecil.",
        notes: "Alternatif Ir-192 karena shielding lebih ringan & focal spot kecil."
    },
    "Tl-201": {
        name: "Thallium-201",
        halflife: "73 jam",
        radType: "X-ray / Gamma Rendah",
        energy: 0.071, gammaConst: 12, // X-rays dominant (~70-80 keV)
        uses: "Pencitraan perfusi jantung (Cardiac Stress Test).",
        form: "Thallous chloride.",
        notes: "Energi rendah, atenuasi jaringan tubuh cukup signifikan."
    },
    "Xe-133": {
        name: "Xenon-133",
        halflife: "5.24 hari",
        radType: "Beta + Gamma Lemah (Gas)",
        energy: 0.081, gammaConst: 10,
        uses: "Studi ventilasi paru-paru.",
        form: "Gas inhalasi.",
        notes: "Membutuhkan sistem penampung gas buang (trap) khusus."
    },
    "Yb-169": {
        name: "Ytterbium-169",
        halflife: "32 hari",
        radType: "Gamma",
        energy: 0.198, gammaConst: 40,
        uses: "Radiografi Industri (NDT) pipa diameter kecil.",
        form: "Sealed source miniatur.",
        notes: "Spektrum energi mirip Ir-192 tapi lebih rendah, shielding lebih mudah."
    }
};

/* DOM ELEMENTS */
const isoSel = document.getElementById('isotope-select');
const matSel = document.getElementById('material-select');
const actInput = document.getElementById('activity');
const actUnit = document.getElementById('act-unit');
const distInput = document.getElementById('distance');
const thickInput = document.getElementById('thick-input');
const thickSlider = document.getElementById('thick-slider');

// Info Boxes
const infoHalf = document.getElementById('info-halflife');
const infoRad = document.getElementById('info-radtype');
const infoUses = document.getElementById('info-uses');
const infoForm = document.getElementById('info-form');
const infoNotes = document.getElementById('info-notes');
const matDensity = document.getElementById('mat-density');

// Results
const ioRes = document.getElementById('io-result');
const valHvl = document.getElementById('val-hvl');
const valTvl = document.getElementById('val-tvl');
const transPerc = document.getElementById('trans-perc');
const finalDose = document.getElementById('final-dose');
const safetyStatus = document.getElementById('safety-status');

// Visuals
const visualWall = document.getElementById('visual-wall');
let attChart = null;

/* --- INITIALIZATION --- */
function init() {
    // Populate Isotopes
    Object.keys(isotopeDB).sort().forEach(key => {
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = `${key} - ${isotopeDB[key].name}`;
        isoSel.appendChild(opt);
    });
    isoSel.value = "Cs-137"; 

    // Populate Materials
    Object.keys(materialDB).forEach(key => {
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = materialDB[key].name;
        matSel.appendChild(opt);
    });
    matSel.value = "lead"; 

    setupChart();
    calculate();
}

/* --- LOGIC: ESTIMASI HVL --- */
function getEstimatedHVL(energyMeV, matKey) {
    const mat = materialDB[matKey];
    const density = mat.density;
    
    // Beta Source / Low Energy handling
    if (energyMeV <= 0) return 0.001; 

    // ESTIMASI KOEFISIEN ATENUASI MASSA (cm²/g)
    // Logika: 
    // - Material High-Z (Pb, U, W) sangat efektif di energi rendah (efek fotolistrik).
    // - Material Low-Z (Air, Beton) atenuasinya lebih linear/datar.
    
    let massAtten = 0.06; // Default baseline (seperti air/beton di energi menengah)

    // KATEGORI 1: VERY HIGH Z (Uranium, Tungsten, Gold, Lead, Hi-D Glass)
    if (['lead', 'tungsten', 'uranium', 'gold', 'lglass_hi'].includes(matKey)) {
        if (energyMeV < 0.1) massAtten = 2.0;       // Sangat tinggi (Photoelectric)
        else if (energyMeV < 0.5) massAtten = 0.2;  // Sedang
        else massAtten = 0.05;                      // Pair production region starts later
    } 
    // KATEGORI 2: MEDIUM Z (Iron, Copper, Tin, Barite)
    else if (['iron', 'copper', 'tin', 'barite', 'magnetite'].includes(matKey)) {
        if (energyMeV < 0.1) massAtten = 0.5;
        else massAtten = 0.06;
    }
    // KATEGORI 3: LOW Z (Concrete, Aluminum, Glass Std)
    else if (['concrete', 'aluminum', 'brick', 'lglass_std'].includes(matKey)) {
        if (energyMeV < 0.1) massAtten = 0.2;
        else massAtten = 0.06;
    }
    // KATEGORI 4: VERY LOW Z (Water, Plastic, Wood, Paraffin)
    else {
        // Hampir konstan untuk Compton Scattering
        massAtten = 0.09; 
    }

    // Koreksi khusus untuk Air/Udara agar tidak error matematika
    if (matKey === 'air') massAtten = 0.08;

    // RUMUS: HVL = 0.693 / (MassAtten * Density)
    const hvl = 0.693 / (massAtten * density);
    
    // Safety clamp (cegah HVL 0 atau infinity)
    return Math.max(0.001, hvl);
}

/* --- CALCULATION --- */
function calculate() {
    const iso = isotopeDB[isoSel.value];
    const mat = materialDB[matSel.value];
    
    // 1. Update Info Box
    infoHalf.textContent = iso.halflife;
    infoRad.textContent = iso.radType;
    infoUses.textContent = iso.uses;
    infoForm.textContent = iso.form || "-";
    infoNotes.textContent = iso.notes;
    matDensity.textContent = mat.density;

    // 2. Visualisasi Dinding
    const thickness = parseFloat(thickInput.value);
    const maxPx = 180; 
    let pxWidth = (thickness / 50) * maxPx;
    visualWall.style.width = `${Math.max(4, pxWidth)}px`;
    visualWall.style.backgroundColor = mat.color;
    visualWall.innerHTML = `<span class="wall-label" style="color:rgba(255,255,255,0.7)">${thickness}cm</span>`;

    // 3. Hitung Io
    let act = parseFloat(actInput.value);
    const unit = actUnit.value;
    if (unit === 'Ci') act *= 37;
    if (unit === 'MBq') act /= 1000;
    if (unit === 'mCi') act *= 0.037;

    const dist = parseFloat(distInput.value) || 0.1;
    
    // Cek jika Beta Murni
    if (iso.gammaConst === 0) {
        ioRes.textContent = "N/A (Beta)";
        finalDose.textContent = "0.00";
        safetyStatus.innerHTML = "<i class='fas fa-exclamation-circle'></i> SUMBER BETA: Gunakan shielding ringan (Plastik)";
        safetyStatus.className = "status-badge warn";
        valHvl.textContent = "-"; valTvl.textContent = "-"; transPerc.textContent = "0%";
        updateChartData(0, 1);
        return;
    }

    let io = (iso.gammaConst * act) / (dist * dist);
    ioRes.textContent = io.toLocaleString('en-US', {maximumFractionDigits: 2});

    // 4. Hitung Shielding
    const hvl = getEstimatedHVL(iso.energy, matSel.value);
    const tvl = hvl * 3.32;
    
    valHvl.textContent = hvl.toFixed(3) + " cm";
    valTvl.textContent = tvl.toFixed(3) + " cm";

    const finalI = io * Math.pow(0.5, thickness / hvl);
    const trans = (finalI / io) * 100;

    finalDose.textContent = finalI.toLocaleString('en-US', {maximumFractionDigits: 4});
    transPerc.textContent = trans.toFixed(2) + "%";

    updateSafety(finalI);
    updateChartData(io, hvl);
}

function updateSafety(dose) {
    const pubLim = 0.5;
    const workLim = 10.0;

    safetyStatus.className = "status-badge";
    if (dose < pubLim) {
        safetyStatus.classList.add("safe");
        safetyStatus.innerHTML = `<i class="fas fa-check-circle"></i> AMAN (PUBLIK)`;
    } else if (dose < workLim) {
        safetyStatus.classList.add("safe"); // Tetap hijau tapi info beda
        safetyStatus.innerHTML = `<i class="fas fa-user-shield"></i> AMAN (PEKERJA)`;
    } else {
        safetyStatus.classList.add("danger");
        safetyStatus.innerHTML = `<i class="fas fa-radiation"></i> BAHAYA / HIGH DOSE`;
    }
}

/* --- CHART --- */
function setupChart() {
    const ctx = document.getElementById('attChart').getContext('2d');
    
    // Gradient untuk area bawah grafik
    let gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 243, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(0, 243, 255, 0.0)');

    attChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Dosis Radiasi (µSv/h)',
                data: [],
                borderColor: '#00f3ff',
                backgroundColor: gradient,
                borderWidth: 2,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { 
                    type: 'logarithmic', 
                    grid: {color: '#333'},
                    title: { display: true, text: 'Dosis (Log Scale)', color: '#666' }
                },
                x: { 
                    grid: {color: '#222'},
                    title: { display: true, text: 'Ketebalan (cm)', color: '#666' }
                }
            },
            plugins: { 
                legend: {display: false},
                tooltip: { 
                    mode: 'index', intersect: false,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    titleColor: '#00f3ff',
                    bodyFont: { family: 'Roboto Mono' }
                }
            },
            interaction: { mode: 'nearest', axis: 'x', intersect: false }
        }
    });
}

function updateChartData(io, hvl) {
    const labels = [];
    const data = [];
    // Plot sampai 50 cm
    for(let x=0; x<=50; x+=1) {
        labels.push(x);
        let val = io * Math.pow(0.5, x/hvl);
        // Chart logaritma tidak bisa handle 0, jadi ganti dengan angka sangat kecil
        if(val <= 0) val = 0.0001;
        data.push(val);
    }
    attChart.data.labels = labels;
    attChart.data.datasets[0].data = data;
    attChart.update();
}

/* --- EVENTS --- */
[isoSel, actInput, actUnit, distInput, matSel].forEach(el => el.addEventListener('input', calculate));
thickInput.addEventListener('input', (e) => { thickSlider.value = e.target.value; calculate(); });
thickSlider.addEventListener('input', (e) => { thickInput.value = e.target.value; calculate(); });

// Resize observer untuk chart responsif saat container berubah
const resizeObserver = new ResizeObserver(() => { attChart.resize(); });
resizeObserver.observe(document.querySelector('.graph-card'));

init();