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

### Opsi 1 — Deploy ke GitHub Pages + Supabase (Gratis, Tanpa Server Python!) *(Direkomendasikan)*
Website ini sudah terintegrasi penuh dengan **Supabase** (Database JSON + Storage upload foto) sehingga bisa langsung di-host di **GitHub Pages** tanpa backend Python:

1. **Buat Project Supabase** di [supabase.com](https://supabase.com/) (Free Tier gratis).
2. Buka **SQL Editor** di dashboard Supabase, lalu salin & jalankan seluruh isi file [`supabase-setup.sql`](supabase-setup.sql).
   - Script ini otomatis membuat tabel `dear_umai_store` (database JSON) dan bucket publik `dear-umai-media` (upload foto + auto-hapus foto tidak terpakai).
3. Buka **Project Settings → API** di Supabase, salin **Project URL** dan **anon public key**.
4. Buka file [`supabase-client.js`](supabase-client.js), lalu isi `url` dan `anonKey`:
   ```js
   window.DEAR_UMAI_SUPABASE_CONFIG = {
     url: "https://PROJECT_ID_ANDA.supabase.co",
     anonKey: "eyJhbGciOiJIUzI1NiIs...",
     table: "dear_umai_store",
     bucket: "dear-umai-media",
   };
   ```
5. Commit & push ke GitHub, lalu aktifkan **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
6. Selesai! Website utama (`/`), halaman `/bayar/`, dan CMS `/admin/` (termasuk upload foto & sinkronisasi real-time antar semua device) langsung aktif di GitHub Pages.

### Opsi 2 — Preview / Host Lokal dengan Python (`server.py`)
Jika `url` & `anonKey` di `supabase-client.js` masih kosong, proyek otomatis fallback ke `server.py` (menyimpan ke `data/store.json` & `assets/products/`):

```bash
./start-preview.sh
```
