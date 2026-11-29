/**
 * ============================================================
 * KONFIGURASI TOKO & TEMA KATEGORI — DEAR UMAI
 * ============================================================
 * Seluruh data produk, kategori, testimoni, sosmed, pembayaran,
 * dan galeri dikelola sepenuhnya melalui Admin CMS (/admin/)
 * dan disimpan di Supabase. Tidak ada data produk hardcoded.
 */

window.DEAR_UMAI_CONFIG = {
  brandName: "DEAR UMAI",
  tagline: "Cemilan Rumahan & Minuman Segar",
  announcementText: "✨ GRATIS ONGKIR UNTUK WARGA FORTUNE • PESAN SEKARANG →",
  announcementTextGtech: "✨ GRATIS ONGKIR UNTUK KARYAWAN GTECH • PESAN SEKARANG →",
  whatsappNumber: "",
  gtechTeamsUrl:
    "https://teams.microsoft.com/l/chat/19%3A5c82b855b6e74da1ad2fc999cbbca67b%40thread.v2/conversations?context=%7B%22contextType%22%3A%22chat%22%7D",
  instagramHandle: "@dearumai.id",
  instagramUrl: "https://instagram.com/dearumai.id",
  tiktokUrl: "https://tiktok.com/@dearumai.id",
  city: "Indonesia",
  openHours: "Setiap Hari, 09.00 – 20.00 WIB",
};

window.DEAR_UMAI_CATEGORY_THEMES = {
  dimsum: { label: "Dimsum", cardBg: "#82d8e7", titleColor: "#6d3d32" },
  "manis-gurih": { label: "Manis & Gurih", cardBg: "#ffebc1", titleColor: "#b85d00" },
  desserts: { label: "Desserts", cardBg: "#f4c0d6", titleColor: "#bc0041" },
  minuman: { label: "Minuman", cardBg: "#c2e5e2", titleColor: "#006963" },
};

// Dikosongkan — selalu mengambil data langsung dari CMS (Supabase)
window.DEAR_UMAI_MENU = [];
window.DEAR_UMAI_TESTIMONIALS = [];
