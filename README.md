# Dear Umai — Website & Admin CMS

Website resmi usaha rumahan makanan & minuman ringan **Dear Umai**, lengkap dengan katalog interaktif, pilihan varian produk, keranjang checkout WhatsApp / Microsoft Teams (mode `?customer=gtech`), halaman pembayaran `/bayar`, serta Admin CMS `/admin` dengan upload foto langsung dan sinkronisasi lintas perangkat.

---

## Fitur Utama

- **Storefront (`/`)**:
  - Katalog menu dengan filter kategori otomatis, badge resmi (`BEST SELLER`, `FAVORIT`, `BARU`, `LIMITED`, `SOLD OUT`), dan popup pilih varian wajib.
  - Keranjang belanja dengan checkout otomatis ke **WhatsApp** (nomor diambil dari *Manajemen Sosmed*).
  - Mode khusus karyawan GTech (**`/?customer=gtech`**): pengumuman khusus, tautan ke grup Microsoft Teams **GDC**, serta popup salin template pesanan.
- **Halaman Info Pembayaran (`/bayar`)**:
  - Menampilkan QRIS (bisa zoom & simpan gambar) dan daftar rekening Transfer (dengan tombol salin nomor rekening 1-klik).
  - Mendukung mode `/?customer=gtech` untuk tombol kirim bukti ke grup GDC.
- **Admin CMS (`/admin`)**:
  - Login admin (`dwinissa` & `ilham`).
  - **Manajemen Produk**: Tambah, Lihat Detail, Edit, Hapus produk (Varian / Non-Varian, upload foto langsung atau URL gambar, auto-hapus foto tidak terpakai).
  - **Manajemen Testimoni**: Tambah, Edit, Hapus testimoni dengan rating bintang 1–5.
  - **Manajemen Lainnya**: Manajemen Sosmed, Manajemen Pembayaran (Transfer & QRIS), serta Galeri Momen Dear Umai.

---

## Struktur Proyek

```text
dear-umai/
├── index.html          # Halaman utama storefront
├── styles.css          # Stylesheet storefront
├── menu-data.js        # Konfigurasi default & data menu awal
├── app.js              # Logika katalog, keranjang, mode GTech & sinkronisasi CMS
├── server.py           # Mini server Python (static + API /api/store & /api/upload)
├── start-preview.sh    # Script cepat menjalankan preview lokal & LAN (Wi-Fi)
├── admin/              # Halaman Admin CMS (/admin)
│   ├── index.html
│   ├── admin.css
│   └── admin.js
├── bayar/              # Halaman Info Pembayaran (/bayar)
│   └── index.html
├── data/               # Penyimpanan JSON sinkronisasi CMS (otomatis dibuat server.py)
└── assets/             # Aset foto & folder upload produk (assets/products/)
```

---

## Cara Menjalankan Preview (Lokal & HP di Wi-Fi yang Sama)

Proyek ini menggunakan **Python 3 bawaan macOS/Linux** (tanpa perlu install dependency/library tambahan).

### 1. Cara Cepat (Rekomendasi)
Buka terminal di dalam folder `dear-umai`, lalu jalankan:

```bash
./start-preview.sh
```

Atau jika ingin menentukan port sendiri (default `8766`):

```bash
./start-preview.sh 8766
```

### 2. Menjalankan Manual dengan Python
```bash
python3 server.py 8766
```

### Alamat Akses
- **Website Utama**: `http://localhost:8766/`
- **Mode GTech**: `http://localhost:8766/?customer=gtech`
- **Info Pembayaran**: `http://localhost:8766/bayar/`
- **Admin CMS**: `http://localhost:8766/admin/`
- **Dari HP / Device Lain (Wi-Fi sama)**: `http://<IP-LAPTOP-ANDA>:8766/` *(IP otomatis ditampilkan saat menjalankan `./start-preview.sh`)*

Tekan **`Ctrl + C`** di terminal untuk menghentikan server.

---

## Cara Build & Deploy

Proyek ini dibangun dengan **HTML, CSS, dan Vanilla JavaScript (zero-build)** serta **Python 3 Standard Library** sehingga **tidak memerlukan proses build (`npm install` / `npm run build`)**.

### Opsi 1 — Deploy dengan Fitur Penuh (CMS Upload & Sinkronisasi Antar Device)
Jalankan `server.py` di VPS / server Linux / Railway / Render / Fly.io yang mendukung Python 3:

```bash
python3 server.py 8080
```
Pastikan folder `data/` dan `assets/products/` memiliki izin tulis (*write permission*) agar penyimpanan JSON dan upload gambar berjalan lancar.

### Opsi 2 — Deploy Static Site (Netlify / Vercel / GitHub Pages)
Cukup upload atau hubungkan langsung folder `dear-umai` ke **Netlify**, **Vercel**, atau **GitHub Pages** tanpa perintah build (*Build command*: kosong, *Publish directory*: `.`).
> **Catatan Static Mode:** Pada hosting statis tanpa `server.py`, seluruh halaman storefront, `/bayar`, dan `/admin` tetap berjalan normal menggunakan `localStorage` browser (untuk upload gambar ke disk dan sinkronisasi antar device, gunakan Opsi 1 dengan `server.py`).
