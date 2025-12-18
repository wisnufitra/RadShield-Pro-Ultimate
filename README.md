# ☢️ RadShield Pro Ultimate

**RadShield Pro** adalah simulator dosimetri dan proteksi radiasi berbasis web yang dikembangkan khusus untuk keperluan edukasi di bidang Teknik Nuklir dan Instrumentasi.

Aplikasi ini menggabungkan kalkulasi fisika (Hukum Kuadrat Terbalik & Atenuasi Eksponensial) dengan database isotop lengkap untuk mensimulasikan efektivitas dinding penahan radiasi.

![RadShield Banner](https://img.shields.io/badge/Status-Operational-green?style=for-the-badge)
![Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JS-blue?style=for-the-badge)

## 🌟 Fitur Utama

### 1. Database Sumber Komprehensif
- Mendukung **25+ Isotop** (Industri, Medis, & Riset).
- Termasuk: Co-60, Cs-137, Ir-192, Lu-177, Am-241, dll.
- Deteksi otomatis jenis radiasi (Gamma, Beta, Alpha, Neutron).
- Info detail: Waktu paruh, Energi, Konstanta Gamma, dan Kegunaan.

### 2. Advanced Shielding Physics
- **15+ Jenis Material:** Termasuk Depleted Uranium (DU), Tungsten, Lead Glass, dan Beton Barite.
- **Estimasi HVL Cerdas:** Menghitung Half Value Layer berdasarkan densitas material dan energi isotop.
- **Visualisasi Dinding:** Dinding penahan berubah warna dan ketebalan secara visual.

### 3. Analisis Dosimetri
- Kalkulasi Laju Dosis Awal ($I_0$) otomatis berdasarkan Aktivitas (Ci/Bq) dan Jarak.
- Kalkulasi Dosis Akhir ($I$) setelah shielding.
- **Safety Check:** Indikator otomatis batas aman untuk Publik (< 0.5 µSv/h) dan Pekerja (< 10 µSv/h).

### 4. Visualisasi Data
- Grafik Atenuasi Skala Logaritmik (Logarithmic Scale) menggunakan **Chart.js**.
- Tampilan UI bergaya **Cyberpunk Industrial / SCADA**.

## 🛠️ Rumus Fisika yang Digunakan

**1. Inverse Square Law (Hukum Kuadrat Terbalik):**
$$I_0 = \frac{\Gamma \times A}{d^2}$$

**2. Attenuation Law (Hukum Atenuasi):**
$$I = I_0 \times (0.5)^{\frac{x}{HVL}}$$

## 🚀 Cara Menjalankan
Cukup buka file `index.html` di browser modern (Chrome/Edge/Firefox). Tidak perlu instalasi server backend.

---
*Developed by Wisnu Fitra | Poltek Nuklir Student Project*