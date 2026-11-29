/* ==========================================================================
   DEAR UMAI — Admin CMS Logic
   Supabase Auth Accounts + Full CMS CRUD + Live Storefront Sync
   ========================================================================== */

(() => {
  const AUTH_KEY = "dear_umai_cms_auth_v1";
  const AUTH_USER_KEY = "dear_umai_cms_user_v1";
  const STORAGE_KEY = "dear_umai_cms_products_v1";
  const CATEGORIES_STORAGE_KEY = "dear_umai_cms_categories_v1";
  const TESTIMONIALS_STORAGE_KEY = "dear_umai_cms_testimonials_v1";
  const SOCIALS_STORAGE_KEY = "dear_umai_cms_socials_v1";
  const PAYMENTS_STORAGE_KEY = "dear_umai_cms_payments_v1";
  const GALLERY_STORAGE_KEY = "dear_umai_cms_gallery_v1";

  const SOCIAL_ICONS = {
    instagram: {
      label: "Instagram",
      bg: "#be008b",
      color: "#ffffff",
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    },
    whatsapp: {
      label: "WhatsApp",
      bg: "#25d366",
      color: "#181b48",
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    },
    tiktok: {
      label: "TikTok",
      bg: "#82d8e7",
      color: "#181b48",
      svg: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>',
    },
    facebook: {
      label: "Facebook",
      bg: "#1877f2",
      color: "#ffffff",
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    },
    youtube: {
      label: "YouTube",
      bg: "#ef4444",
      color: "#ffffff",
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>',
    },
    x: {
      label: "X / Twitter",
      bg: "#181b48",
      color: "#ffffff",
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    },
    shopee: {
      label: "Shopee",
      bg: "#ff7700",
      color: "#ffffff",
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    },
    website: {
      label: "Website",
      bg: "#6d3d32",
      color: "#fff6eb",
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    },
  };

  const TESTIMONIAL_PALETTES = [
    { cardBg: "#ff7700", shadowColor: "#fdcd00", textColor: "#fff6eb" },
    { cardBg: "#5ccac8", shadowColor: "#c2e5e2", textColor: "#fff6eb" },
    { cardBg: "#6d3d32", shadowColor: "#009ede", textColor: "#fff6eb" },
    { cardBg: "#be008b", shadowColor: "#f4c0d6", textColor: "#fff6eb" },
  ];

  const ALL_BADGES = ["BEST SELLER", "FAVORIT", "BARU", "LIMITED", "SOLD OUT"];
  const NON_SOLD_OUT_BADGES = ["BEST SELLER", "FAVORIT", "BARU", "LIMITED"];

  const BADGE_CLASS_MAP = {
    "BEST SELLER": "badge--best-seller",
    FAVORIT: "badge--favorit",
    BARU: "badge--baru",
    LIMITED: "badge--limited",
    "SOLD OUT": "badge--sold-out",
  };

  const DEFAULT_CATEGORIES = [
    { slug: "dimsum", label: "Dimsum", cardBg: "#82d8e7", titleColor: "#6d3d32" },
    { slug: "manis-gurih", label: "Manis & Gurih", cardBg: "#ffebc1", titleColor: "#b85d00" },
    { slug: "desserts", label: "Desserts", cardBg: "#f4c0d6", titleColor: "#bc0041" },
    { slug: "minuman", label: "Minuman", cardBg: "#c2e5e2", titleColor: "#006963" },
  ];

  const EXTRA_PASTEL_THEMES = [
    { cardBg: "#e2b0d1", titleColor: "#611055" },
    { cardBg: "#ffd8b8", titleColor: "#a84400" },
    { cardBg: "#fcf2bb", titleColor: "#6d3d32" },
    { cardBg: "#d4e6f1", titleColor: "#2c4a6b" },
  ];

  // DOM Elements
  const loginScreen = document.getElementById("loginScreen");
  const adminShell = document.getElementById("adminShell");
  const loginForm = document.getElementById("loginForm");
  const loginTitle = document.getElementById("loginTitle");
  const loginSubtitle = document.getElementById("loginSubtitle");
  const loginConfirmWrap = document.getElementById("loginConfirmWrap");
  const loginPasswordConfirm = document.getElementById("loginPasswordConfirm");
  const loginSubmitBtn = document.getElementById("loginSubmitBtn");
  const loginError = document.getElementById("loginError");
  const logoutBtn = document.getElementById("logoutBtn");
  const sidebarRole = document.getElementById("sidebarRole");

  const adminProductsGrid = document.getElementById("adminProductsGrid");
  const productCountText = document.getElementById("productCountText");
  const adminFilterTabs = document.getElementById("adminFilterTabs");
  const openAddProductBtn = document.getElementById("openAddProductBtn");
  const resetDefaultBtn = document.getElementById("resetDefaultBtn");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const productFormModal = document.getElementById("productFormModal");
  const productFormTitle = document.getElementById("productFormTitle");
  const productForm = document.getElementById("productForm");
  const productFormError = document.getElementById("productFormError");

  const editProductId = document.getElementById("editProductId");
  const fieldName = document.getElementById("fieldName");
  const fieldImage = document.getElementById("fieldImage");
  const fieldImageUrl = document.getElementById("fieldImageUrl");
  const fieldImageFile = document.getElementById("fieldImageFile");
  const imageUploadPanel = document.getElementById("imageUploadPanel");
  const imageUrlPanel = document.getElementById("imageUrlPanel");
  const imagePreviewWrap = document.getElementById("imagePreviewWrap");
  const imagePreviewImg = document.getElementById("imagePreviewImg");
  const imagePreviewText = document.getElementById("imagePreviewText");
  const clearImageBtn = document.getElementById("clearImageBtn");
  const fieldDesc = document.getElementById("fieldDesc");
  const fieldStoreTab = document.getElementById("fieldStoreTab");
  const toggleNewCategoryBtn = document.getElementById("toggleNewCategoryBtn");
  const newCategoryWrap = document.getElementById("newCategoryWrap");
  const newCategoryInput = document.getElementById("newCategoryInput");
  const saveNewCategoryBtn = document.getElementById("saveNewCategoryBtn");
  const fieldSatuan = document.getElementById("fieldSatuan");
  const fieldPrice = document.getElementById("fieldPrice");
  const fieldStock = document.getElementById("fieldStock");
  const fieldMeasure = document.getElementById("fieldMeasure");
  const measureLabel = document.getElementById("measureLabel");

  const nonVarianPanel = document.getElementById("nonVarianPanel");
  const varianPanel = document.getElementById("varianPanel");
  const variantRowsContainer = document.getElementById("variantRowsContainer");
  const addVariantRowBtn = document.getElementById("addVariantRowBtn");

  const categoryRowsContainer = document.getElementById("categoryRowsContainer");
  const addCategoryRowBtn = document.getElementById("addCategoryRowBtn");

  const detailModal = document.getElementById("detailModal");
  const detailModalBody = document.getElementById("detailModalBody");
  const detailEditBtn = document.getElementById("detailEditBtn");
  const detailDeleteBtn = document.getElementById("detailDeleteBtn");

  const deleteModal = document.getElementById("deleteModal");
  const deleteModalTitle = document.getElementById("deleteModalTitle");
  const deleteModalQuestion = document.querySelector(".delete-modal__question");
  const deleteTargetName = document.getElementById("deleteTargetName");
  const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
  const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

  // Testimonials Management DOM
  const navProductsBtn = document.getElementById("navProductsBtn");
  const navTestimonialsBtn = document.getElementById("navTestimonialsBtn");
  const navOthersBtn = document.getElementById("navOthersBtn");
  const navAccountsBtn = document.getElementById("navAccountsBtn");
  const productsView = document.getElementById("productsView");
  const testimonialsView = document.getElementById("testimonialsView");
  const othersView = document.getElementById("othersView");
  const accountsView = document.getElementById("accountsView");
  const accountCountText = document.getElementById("accountCountText");
  const openAddAccountBtn = document.getElementById("openAddAccountBtn");
  const accountsTableBody = document.getElementById("accountsTableBody");
  const accountFormModal = document.getElementById("accountFormModal");
  const accountFormTitle = document.getElementById("accountFormTitle");
  const accountForm = document.getElementById("accountForm");
  const editAccountUsername = document.getElementById("editAccountUsername");
  const fieldAccountUser = document.getElementById("fieldAccountUser");
  const fieldAccountPass = document.getElementById("fieldAccountPass");
  const fieldAccountPassConfirm = document.getElementById("fieldAccountPassConfirm");
  const accountFormError = document.getElementById("accountFormError");
  const testimonialCountText = document.getElementById("testimonialCountText");
  const openAddTestimonialBtn = document.getElementById("openAddTestimonialBtn");
  const testimonialsTableBody = document.getElementById("testimonialsTableBody");

  // Others Management DOM (Sosmed & Pembayaran)
  const socialCountText = document.getElementById("socialCountText");
  const openAddSocialBtn = document.getElementById("openAddSocialBtn");
  const socialsTableBody = document.getElementById("socialsTableBody");
  const socialFormModal = document.getElementById("socialFormModal");
  const socialFormTitle = document.getElementById("socialFormTitle");
  const socialForm = document.getElementById("socialForm");
  const editSocialId = document.getElementById("editSocialId");
  const fieldSocialName = document.getElementById("fieldSocialName");
  const fieldSocialUrl = document.getElementById("fieldSocialUrl");
  const socialIconPanel = document.getElementById("socialIconPanel");
  const socialUploadPanel = document.getElementById("socialUploadPanel");
  const socialIconPicker = document.getElementById("socialIconPicker");
  const fieldSocialIcon = document.getElementById("fieldSocialIcon");
  const fieldSocialLogoFile = document.getElementById("fieldSocialLogoFile");
  const fieldSocialLogoImage = document.getElementById("fieldSocialLogoImage");
  const socialLogoPreviewWrap = document.getElementById("socialLogoPreviewWrap");
  const socialLogoPreviewImg = document.getElementById("socialLogoPreviewImg");
  const socialLogoPreviewText = document.getElementById("socialLogoPreviewText");
  const clearSocialLogoBtn = document.getElementById("clearSocialLogoBtn");
  const socialFormError = document.getElementById("socialFormError");

  const paymentCountText = document.getElementById("paymentCountText");
  const openAddPaymentBtn = document.getElementById("openAddPaymentBtn");
  const paymentsTableBody = document.getElementById("paymentsTableBody");
  const paymentFormModal = document.getElementById("paymentFormModal");
  const paymentFormTitle = document.getElementById("paymentFormTitle");
  const paymentForm = document.getElementById("paymentForm");
  const editPaymentId = document.getElementById("editPaymentId");
  const fieldPaymentName = document.getElementById("fieldPaymentName");
  const fieldPaymentLogoFile = document.getElementById("fieldPaymentLogoFile");
  const fieldPaymentLogoImage = document.getElementById("fieldPaymentLogoImage");
  const paymentLogoPreviewWrap = document.getElementById("paymentLogoPreviewWrap");
  const paymentLogoPreviewImg = document.getElementById("paymentLogoPreviewImg");
  const paymentLogoPreviewText = document.getElementById("paymentLogoPreviewText");
  const clearPaymentLogoBtn = document.getElementById("clearPaymentLogoBtn");
  const paymentTransferPanel = document.getElementById("paymentTransferPanel");
  const paymentQrisPanel = document.getElementById("paymentQrisPanel");
  const fieldPaymentAccount = document.getElementById("fieldPaymentAccount");
  const fieldPaymentHolder = document.getElementById("fieldPaymentHolder");
  const fieldPaymentQrisFile = document.getElementById("fieldPaymentQrisFile");
  const fieldPaymentQrisImage = document.getElementById("fieldPaymentQrisImage");
  const paymentQrisPreviewWrap = document.getElementById("paymentQrisPreviewWrap");
  const paymentQrisPreviewImg = document.getElementById("paymentQrisPreviewImg");
  const paymentQrisPreviewText = document.getElementById("paymentQrisPreviewText");
  const clearPaymentQrisBtn = document.getElementById("clearPaymentQrisBtn");
  const paymentFormError = document.getElementById("paymentFormError");

  const galleryCountText = document.getElementById("galleryCountText");
  const galleryUploadInput = document.getElementById("galleryUploadInput");
  const galleryCmsGrid = document.getElementById("galleryCmsGrid");

  const testimonialFormModal = document.getElementById("testimonialFormModal");
  const testimonialFormTitle = document.getElementById("testimonialFormTitle");
  const testimonialForm = document.getElementById("testimonialForm");
  const editTestimonialId = document.getElementById("editTestimonialId");
  const fieldTestiName = document.getElementById("fieldTestiName");
  const fieldTestiRating = document.getElementById("fieldTestiRating");
  const fieldTestiQuote = document.getElementById("fieldTestiQuote");
  const starPicker = document.getElementById("starPicker");
  const starPickerLabel = document.getElementById("starPickerLabel");
  const testimonialFormError = document.getElementById("testimonialFormError");

  const adminToast = document.getElementById("adminToast");

  let toastTimer = null;
  let syncTimer = null;
  let activeView = "products";
  let activeFilter = "all";
  let currentDetailId = null;
  let pendingDeleteId = null;
  let pendingDeleteType = "product"; // "product" | "testimonial"
  let categories = [];
  let products = [];
  let testimonials = [];
  let socials = [];
  let payments = [];
  let gallery = [];
  let admins = [];
  let adminsLoaded = false;
  let isFirstTimeSetup = false;
  categories = loadCategories();
  products = loadProducts();
  testimonials = loadTestimonials();
  socials = loadSocials();
  payments = loadPayments();
  gallery = loadGallery();
  pruneUnusedCategories();

  function pruneUnusedCategories() {
    const usedSlugs = new Set(products.map((p) => p.category).filter(Boolean));
    const cleaned = categories.filter((c) => usedSlugs.has(c.slug));
    if (cleaned.length !== categories.length) {
      saveCategories(cleaned);
    }
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function loadCategories() {
    try {
      const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    saveCategories(DEFAULT_CATEGORIES);
    return [...DEFAULT_CATEGORIES];
  }

  function hydrateDefaultTestimonials() {
    const seed = Array.isArray(window.DEAR_UMAI_TESTIMONIALS) ? window.DEAR_UMAI_TESTIMONIALS : [];
    return seed.map((t, idx) => ({
      id: t.id || `testi-${idx + 1}`,
      author: t.author || "Pelanggan",
      rating: typeof t.rating === "number" ? t.rating : 5,
      quote: t.quote || "",
      cardBg: t.cardBg || TESTIMONIAL_PALETTES[idx % TESTIMONIAL_PALETTES.length].cardBg,
      shadowColor: t.shadowColor || TESTIMONIAL_PALETTES[idx % TESTIMONIAL_PALETTES.length].shadowColor,
      textColor: t.textColor || "#fff6eb",
    }));
  }

  function loadTestimonials() {
    try {
      const raw = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    const seeded = hydrateDefaultTestimonials();
    try {
      localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(seeded));
    } catch {
      // ignore
    }
    return seeded;
  }

  function saveTestimonials(list) {
    testimonials = list;
    try {
      localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    syncStoreToServer();
  }

  function hydrateDefaultSocials() {
    const cfg = window.DEAR_UMAI_CONFIG || {};
    return [
      {
        id: "soc-ig",
        name: "Instagram",
        url: cfg.instagramUrl || "https://instagram.com/dearumai.id",
        logoMode: "icon",
        icon: "instagram",
        logoImage: "",
      },
      {
        id: "soc-wa",
        name: "WhatsApp",
        url: `https://wa.me/${cfg.whatsappNumber || "6281234567890"}`,
        logoMode: "icon",
        icon: "whatsapp",
        logoImage: "",
      },
    ];
  }

  function loadSocials() {
    try {
      const raw = localStorage.getItem(SOCIALS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    const seeded = hydrateDefaultSocials();
    try {
      localStorage.setItem(SOCIALS_STORAGE_KEY, JSON.stringify(seeded));
    } catch {
      // ignore
    }
    return seeded;
  }

  function saveSocials(list) {
    socials = list;
    try {
      localStorage.setItem(SOCIALS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    syncStoreToServer();
  }

  function hydrateDefaultPayments() {
    return [
      {
        id: "pay-bca",
        name: "BCA",
        logoImage: "",
        type: "transfer",
        accountNumber: "5271093102",
        accountHolder: "ILHAM ANUGRAH",
        qrisImage: "",
      },
    ];
  }

  function loadPayments() {
    try {
      const raw = localStorage.getItem(PAYMENTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    const seeded = hydrateDefaultPayments();
    try {
      localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(seeded));
    } catch {
      // ignore
    }
    return seeded;
  }

  function savePayments(list) {
    payments = list;
    try {
      localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    syncStoreToServer();
  }

  function loadGallery() {
    try {
      const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  }

  function saveGallery(list) {
    gallery = list;
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
    syncStoreToServer();
  }

  function syncStoreToServer() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      const payload = { products, categories, testimonials, socials, payments, gallery };
      if (window.DearUmaiDB) {
        window.DearUmaiDB.saveStore(payload).catch(() => {
          // Offline / static fallback: localStorage still persists locally
        });
        return;
      }
      fetch("/api/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }, 100);
  }

  async function hydrateFromServer() {
    try {
      const data = window.DearUmaiDB
        ? await window.DearUmaiDB.fetchStore()
        : await fetch("/api/store", { cache: "no-store" })
            .then((r) => (r.ok ? r.json() : null))
            .then((j) => (j && j.ok ? j.data : null));

      if (data) {
        if (Array.isArray(data.categories)) {
          categories = data.categories;
          localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
        }
        if (Array.isArray(data.products)) {
          products = data.products;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        }
        if (Array.isArray(data.testimonials)) {
          testimonials = data.testimonials;
          localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(testimonials));
        }
        if (Array.isArray(data.socials)) {
          socials = data.socials;
          localStorage.setItem(SOCIALS_STORAGE_KEY, JSON.stringify(socials));
        }
        if (Array.isArray(data.payments)) {
          payments = data.payments;
          localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(payments));
        }
        if (Array.isArray(data.gallery)) {
          gallery = data.gallery;
          localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(gallery));
        }
        pruneUnusedCategories();
        if (isAuthenticated()) {
          renderAdminFilterTabs();
          renderProductGrid();
          renderTestimonialsTable();
          renderSocialsTable();
          renderPaymentsTable();
          renderGalleryGrid();
        }
      } else {
        // First time on Supabase / server: push initial seeded data
        syncStoreToServer();
      }
    } catch {
      // Static fallback: localStorage mode works fine
    }
  }

  function saveCategories(list) {
    categories = list;
    try {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
    syncStoreToServer();
  }

  function getCategoryLabel(slug) {
    const found = categories.find((c) => c.slug === slug) || DEFAULT_CATEGORIES.find((c) => c.slug === slug);
    return found ? found.label : slug;
  }

  function renderCategorySelectOptions(selectedSlug) {
    const source = categories.length > 0 ? categories : DEFAULT_CATEGORIES;
    fieldStoreTab.innerHTML = source
      .map(
        (c) => `<option value="${c.slug}" ${c.slug === selectedSlug ? "selected" : ""}>${c.label}</option>`
      )
      .join("");
  }

  function renderAdminFilterTabs() {
    const validSlugs = new Set(["all", ...categories.map((c) => c.slug)]);
    if (!validSlugs.has(activeFilter)) {
      activeFilter = "all";
    }
    adminFilterTabs.innerHTML = [
      `<button type="button" class="tab-pill ${activeFilter === "all" ? "is-active" : ""}" data-filter="all">Semua</button>`,
      ...categories.map(
        (c) =>
          `<button type="button" class="tab-pill ${activeFilter === c.slug ? "is-active" : ""}" data-filter="${c.slug}">${c.label}</button>`
      ),
    ].join("");
  }

  // =========================================================================
  // HELPERS & DATA NORMALIZATION
  // =========================================================================
  function formatRupiah(amount) {
    return "Rp" + Number(amount || 0).toLocaleString("id-ID");
  }

  function showToast(msg) {
    adminToast.textContent = msg;
    adminToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => adminToast.classList.remove("is-visible"), 2500);
  }

  function normalizeImageFileName(raw) {
    const cleaned = (raw || "").trim().replace(/^(\.\.\/)?assets\/products\//i, "").replace(/^\/+/, "");
    if (!cleaned) return "";
    return /\.jpe?g$/i.test(cleaned) ? cleaned : `${cleaned}.jpg`;
  }

  function normalizeExternalUrl(raw) {
    const val = (raw || "").trim();
    if (!val) return "";
    if (/^https?:\/\//i.test(val) || /^data:image\//i.test(val)) return val;
    if (val.startsWith("//")) return `https:${val}`;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(val)) return `https://${val}`;
    return val;
  }

  function resolveAdminImageSrc(imagePath) {
    if (!imagePath) return "";
    if (/^https?:\/\//i.test(imagePath) || /^data:image\//i.test(imagePath) || imagePath.startsWith("../")) {
      return imagePath;
    }
    return `../${imagePath}`;
  }

  function getAdminDummyImage(item) {
    const isDrink = item.productType === "minuman" || item.category === "minuman";
    return isDrink ? "../assets/dummy-minuman.jpg" : "../assets/dummy-makanan.jpg";
  }

  function hydrateDefaultProducts() {
    const seed = Array.isArray(window.DEAR_UMAI_MENU) ? window.DEAR_UMAI_MENU : [];
    return seed.map((item) => {
      const hasOptions = Array.isArray(item.options) && item.options.length > 0;
      const productType = item.productType || (item.category === "minuman" ? "minuman" : "makanan");
      return {
        ...item,
        productType,
        variantMode: hasOptions ? "varian" : "non-varian",
        satuan: item.satuan || (productType === "minuman" ? "ml" : "pcs"),
        measure: item.measure || (productType === "minuman" ? "300" : "4"),
        stock: typeof item.stock === "number" ? item.stock : 20,
        options: hasOptions
          ? item.options.map((opt) => ({
              ...opt,
              stock: typeof opt.stock === "number" ? opt.stock : 15,
            }))
          : [],
        badges: Array.isArray(item.badges) ? item.badges : [],
      };
    });
  }

  function loadProducts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    const seeded = hydrateDefaultProducts();
    saveProducts(seeded);
    return seeded;
  }

  function saveProducts(list) {
    products = list;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
    syncStoreToServer();
  }

  function getProductPriceSummary(item) {
    if (item.variantMode === "varian" && Array.isArray(item.options) && item.options.length > 0) {
      const prices = item.options.map((o) => Number(o.price || 0));
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      return min === max ? formatRupiah(min) : `Mulai ${formatRupiah(min)}`;
    }
    return formatRupiah(item.price);
  }

  function getProductTotalStock(item) {
    if (item.variantMode === "varian" && Array.isArray(item.options) && item.options.length > 0) {
      return item.options.reduce((sum, o) => sum + Number(o.stock || 0), 0);
    }
    return Number(item.stock || 0);
  }

  // =========================================================================
  // AUTHENTICATION (Supabase `dear_umai_admins` with SHA-256 hash)
  // =========================================================================
  function isAuthenticated() {
    return sessionStorage.getItem(AUTH_KEY) === "1";
  }

  function updateLoginModeUI() {
    if (!loginTitle) return;
    if (isFirstTimeSetup) {
      loginTitle.textContent = "Buat Akun Admin Pertama";
      loginSubtitle.textContent =
        "Belum ada akun admin di database. Buat akun pertama Anda — password disimpan aman dalam bentuk hash.";
      loginConfirmWrap.classList.remove("is-hidden");
      loginSubmitBtn.textContent = "BUAT AKUN & MASUK →";
    } else {
      loginTitle.textContent = "Admin CMS Login";
      loginSubtitle.textContent =
        "Masuk untuk mengelola daftar produk, harga, varian, dan stok Dear Umai.";
      loginConfirmWrap.classList.add("is-hidden");
      loginSubmitBtn.textContent = "MASUK KE CMS →";
    }
  }

  async function refreshAdmins() {
    try {
      admins = await window.DearUmaiDB.fetchAdmins();
      adminsLoaded = true;
      isFirstTimeSetup = admins.length === 0;
      updateLoginModeUI();
      if (isAuthenticated()) {
        renderAccountsTable();
      }
    } catch (err) {
      adminsLoaded = false;
      const detail = err && err.message ? ` (${err.message})` : "";
      loginError.textContent =
        `Gagal memuat daftar akun admin dari Supabase${detail}. Pastikan script SQL dear_umai_admins sudah dijalankan di Supabase SQL Editor.`;
    }
  }

  function renderAuthState() {
    if (isAuthenticated()) {
      const currentUser = sessionStorage.getItem(AUTH_USER_KEY) || "admin";
      if (sidebarRole) sidebarRole.textContent = `Admin CMS • ${currentUser}`;
      loginScreen.classList.add("is-hidden");
      adminShell.classList.remove("is-hidden");
      renderAdminFilterTabs();
      renderProductGrid();
      renderTestimonialsTable();
      renderSocialsTable();
      renderPaymentsTable();
      renderAccountsTable();
    } else {
      adminShell.classList.add("is-hidden");
      loginScreen.classList.remove("is-hidden");
      updateLoginModeUI();
    }
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";
    const id = document.getElementById("loginId").value.trim().toLowerCase();
    const pass = document.getElementById("loginPassword").value;

    if (!id || !pass) {
      loginError.textContent = "User ID dan Password wajib diisi.";
      return;
    }

    if (!adminsLoaded) {
      await refreshAdmins();
      if (!adminsLoaded) return;
    }

    // First-time setup mode when dear_umai_admins has 0 accounts
    if (isFirstTimeSetup) {
      const confirmPass = loginPasswordConfirm ? loginPasswordConfirm.value : "";
      if (pass.length < 6) {
        loginError.textContent = "Password minimal 6 karakter.";
        return;
      }
      if (pass !== confirmPass) {
        loginError.textContent = "Konfirmasi password tidak cocok.";
        return;
      }
      try {
        loginSubmitBtn.disabled = true;
        admins = await window.DearUmaiDB.upsertAdmin(id, pass);
        isFirstTimeSetup = false;
        sessionStorage.setItem(AUTH_KEY, "1");
        sessionStorage.setItem(AUTH_USER_KEY, id);
        loginForm.reset();
        renderAuthState();
        showToast(`✓ Akun admin "${id}" berhasil dibuat!`);
      } catch (err) {
        loginError.textContent = `Gagal membuat akun: ${err && err.message ? err.message : "Periksa Supabase"}`;
      } finally {
        loginSubmitBtn.disabled = false;
      }
      return;
    }

    // Standard login mode
    try {
      loginSubmitBtn.disabled = true;
      const hash = await window.DearUmaiDB.hashPassword(id, pass);
      const matched = admins.find((a) => a.username === id && a.password_hash === hash);
      if (matched) {
        sessionStorage.setItem(AUTH_KEY, "1");
        sessionStorage.setItem(AUTH_USER_KEY, id);
        loginError.textContent = "";
        loginForm.reset();
        renderAuthState();
        showToast(`✓ Selamat datang, ${id}!`);
      } else {
        loginError.textContent = "User ID atau Password salah. Silakan coba lagi.";
      }
    } finally {
      loginSubmitBtn.disabled = false;
    }
  });

  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_USER_KEY);
    closeAllModals();
    renderAuthState();
  });

  // =========================================================================
  // RENDER PRODUCT CARDS
  // =========================================================================
  function renderBadgesHtml(badges) {
    if (!Array.isArray(badges) || badges.length === 0) return "";
    return badges
      .map((b) => {
        const cls = BADGE_CLASS_MAP[b] || "badge--baru";
        return `<span class="badge ${cls}">${b}</span>`;
      })
      .join("");
  }

  function renderProductGrid() {
    const filtered = products.filter((p) => {
      if (activeFilter === "all") return true;
      return p.category === activeFilter;
    });

    productCountText.textContent = `Menampilkan ${filtered.length} dari ${products.length} produk terdaftar`;

    if (filtered.length === 0) {
      adminProductsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 56px 20px;">
          <p style="font-family: var(--font-display); font-size: 1.4rem; color: var(--cocoa); margin-bottom: 6px;">
            Belum ada produk di kategori ini.
          </p>
          <p style="color: #5b6078;">Klik tombol <strong>+ Tambah Produk</strong> untuk mulai menambahkan produk baru.</p>
        </div>
      `;
      return;
    }

    adminProductsGrid.innerHTML = filtered
      .map((item) => {
        const isSoldOut = (item.badges || []).includes("SOLD OUT");
        const imgSrc = resolveAdminImageSrc(item.image);
        const dummySrc = getAdminDummyImage(item);
        const typeLabel = item.productType === "minuman" ? "Minuman" : "Makanan";
        const modeLabel = item.variantMode === "varian" ? `${(item.options || []).length} Varian` : "Non Varian";
        const totalStock = getProductTotalStock(item);

        return `
        <article class="cms-card ${isSoldOut ? "is-sold-out" : ""}">
          <div>
            <div class="cms-card__media">
              <div class="cms-badges">${renderBadgesHtml(item.badges)}</div>
              <img
                src="${imgSrc || dummySrc}"
                alt="${item.name}"
                class="cms-card__img"
                referrerpolicy="no-referrer"
                onerror="this.onerror=null; this.src='${dummySrc}';"
              />
            </div>
            <div class="cms-card__meta">${typeLabel} • ${getCategoryLabel(item.category)} • ${modeLabel}</div>
            <h3 class="cms-card__title">${item.name}</h3>
            <div class="cms-card__price">${getProductPriceSummary(item)}</div>
            <div class="cms-card__stock">Total Stock: <strong>${totalStock}</strong> • Satuan: <strong>${item.satuan || "-"}</strong></div>
          </div>

          <div class="cms-card__actions">
            <button type="button" class="icon-btn icon-btn--view" data-action="view" data-id="${item.id}" title="Lihat Detail" aria-label="Lihat detail ${item.name}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
            <button type="button" class="icon-btn icon-btn--edit" data-action="edit" data-id="${item.id}" title="Edit Produk" aria-label="Edit ${item.name}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button type="button" class="icon-btn icon-btn--delete" data-action="delete" data-id="${item.id}" title="Hapus Produk" aria-label="Hapus ${item.name}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  // =========================================================================
  // MODALS MANAGEMENT
  // =========================================================================
  function closeAllModals() {
    modalBackdrop.classList.remove("is-open");
    productFormModal.classList.remove("is-open");
    detailModal.classList.remove("is-open");
    deleteModal.classList.remove("is-open");
    if (testimonialFormModal) testimonialFormModal.classList.remove("is-open");
    if (socialFormModal) socialFormModal.classList.remove("is-open");
    if (paymentFormModal) paymentFormModal.classList.remove("is-open");
    if (accountFormModal) accountFormModal.classList.remove("is-open");
    pruneUnusedCategories();
    renderAdminFilterTabs();
  }

  function openModal(modalEl) {
    closeAllModals();
    modalBackdrop.classList.add("is-open");
    modalEl.classList.add("is-open");
  }

  // =========================================================================
  // FORM DYNAMIC CONTROLS (TIPE, VARIAN/NON-VARIAN, CATEGORY BADGE RULES)
  // =========================================================================
  function getSelectedProductType() {
    const checked = productForm.querySelector('input[name="productType"]:checked');
    return checked ? checked.value : "makanan";
  }

  function getSelectedVariantMode() {
    const checked = productForm.querySelector('input[name="variantMode"]:checked');
    return checked ? checked.value : "non-varian";
  }

  function syncTypeAndModeUI(autoUpdateTab = false) {
    const type = getSelectedProductType();
    const mode = getSelectedVariantMode();

    // Update Isi / Ukuran label
    if (type === "minuman") {
      measureLabel.innerHTML = 'Ukuran <span class="req">*</span>';
      fieldMeasure.placeholder = "Contoh: 300";
      if (autoUpdateTab) fieldStoreTab.value = "minuman";
    } else {
      measureLabel.innerHTML = 'Isi <span class="req">*</span>';
      fieldMeasure.placeholder = "Contoh: 4";
      if (autoUpdateTab && fieldStoreTab.value === "minuman") {
        fieldStoreTab.value = "dimsum";
      }
    }

    // Toggle Non Varian vs Varian panels
    const isVarian = mode === "varian";
    nonVarianPanel.classList.toggle("is-hidden", isVarian);
    varianPanel.classList.toggle("is-hidden", !isVarian);

    if (isVarian && variantRowsContainer.children.length === 0) {
      addVariantRow();
    }
  }

  function addVariantRow(data = { label: "", price: "", stock: "" }) {
    const row = document.createElement("div");
    row.className = "variant-row";
    row.innerHTML = `
      <input type="text" class="input var-name" placeholder="Nama varian (cth: 10 pcs Frozen)" value="${data.label || ""}" />
      <input type="number" class="input var-price" min="0" step="500" placeholder="Harga (Rp)" value="${data.price !== "" && data.price !== undefined ? data.price : ""}" />
      <input type="number" class="input var-stock" min="0" placeholder="Stock" value="${data.stock !== "" && data.stock !== undefined ? data.stock : ""}" />
      <button type="button" class="row-remove-btn" title="Hapus varian" aria-label="Hapus varian">✕</button>
    `;
    row.querySelector(".row-remove-btn").addEventListener("click", () => {
      if (variantRowsContainer.children.length > 1) {
        row.remove();
      } else {
        showToast("Minimal harus ada 1 varian.");
      }
    });
    variantRowsContainer.appendChild(row);
  }

  // Category / Badge rules:
  // 1. Multiple badges supported via dynamic <select> rows.
  // 2. If row 1 (or any row) selects "SOLD OUT", cannot add more categories and extra rows are removed.
  // 3. If row 1 selects a non-"SOLD OUT" badge, 2nd+ category dropdowns DO NOT contain "SOLD OUT"
  //    and exclude already-selected badges.
  let categorySelections = [""];

  function renderCategoryRows() {
    if (categorySelections.length === 0) {
      categorySelections = [""];
    }

    const hasSoldOut = categorySelections[0] === "SOLD OUT";
    if (hasSoldOut) {
      categorySelections = ["SOLD OUT"];
    }

    categoryRowsContainer.innerHTML = "";

    categorySelections.forEach((selectedVal, idx) => {
      const row = document.createElement("div");
      row.className = "category-row";

      const select = document.createElement("select");
      select.className = "input category-select";
      select.dataset.idx = String(idx);

      const otherSelected = categorySelections.filter((v, i) => i !== idx && v !== "");
      // 1st badge includes SOLD OUT (unless more than 1 badge exists); 2nd+ NEVER includes SOLD OUT
      const basePool = idx === 0 && categorySelections.length === 1 ? ALL_BADGES : NON_SOLD_OUT_BADGES;
      const availableOptions = basePool.filter((opt) => opt === selectedVal || !otherSelected.includes(opt));

      const emptyOpt = document.createElement("option");
      emptyOpt.value = "";
      emptyOpt.textContent = idx === 0 ? "— Tanpa Badge —" : "— Pilih Badge Tambahan —";
      select.appendChild(emptyOpt);

      availableOptions.forEach((opt) => {
        const o = document.createElement("option");
        o.value = opt;
        o.textContent = opt;
        if (opt === selectedVal) o.selected = true;
        select.appendChild(o);
      });

      select.addEventListener("change", () => {
        const val = select.value;
        categorySelections[idx] = val;
        if (val === "SOLD OUT") {
          categorySelections = ["SOLD OUT"];
        }
        renderCategoryRows();
      });

      row.appendChild(select);

      if (idx > 0) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "row-remove-btn";
        removeBtn.textContent = "✕";
        removeBtn.setAttribute("aria-label", "Hapus badge");
        removeBtn.addEventListener("click", () => {
          categorySelections.splice(idx, 1);
          renderCategoryRows();
        });
        row.appendChild(removeBtn);
      }

      categoryRowsContainer.appendChild(row);
    });

    const firstVal = categorySelections[0];
    const usedNonSoldOutCount = categorySelections.filter((v) => v && v !== "SOLD OUT").length;
    const canAddMore =
      Boolean(firstVal) &&
      firstVal !== "SOLD OUT" &&
      categorySelections.length < NON_SOLD_OUT_BADGES.length &&
      usedNonSoldOutCount === categorySelections.length;

    addCategoryRowBtn.classList.toggle("is-hidden", firstVal === "SOLD OUT");
    addCategoryRowBtn.disabled = !canAddMore;
    addCategoryRowBtn.style.opacity = canAddMore ? "1" : "0.5";
  }

  addCategoryRowBtn.addEventListener("click", () => {
    if (categorySelections[0] === "SOLD OUT") return;
    if (categorySelections.length >= NON_SOLD_OUT_BADGES.length) return;
    categorySelections.push("");
    renderCategoryRows();
  });

  // Add new custom product Category
  toggleNewCategoryBtn.addEventListener("click", () => {
    newCategoryWrap.classList.toggle("is-hidden");
    if (!newCategoryWrap.classList.contains("is-hidden")) {
      newCategoryInput.value = "";
      newCategoryInput.focus();
    }
  });

  function handleAddNewCategory() {
    const label = newCategoryInput.value.trim();
    if (!label) return;
    const slug = slugify(label);
    if (!slug) return;

    const existing = categories.find((c) => c.slug === slug || c.label.toLowerCase() === label.toLowerCase());
    if (existing) {
      renderCategorySelectOptions(existing.slug);
      newCategoryWrap.classList.add("is-hidden");
      showToast(`Category "${existing.label}" sudah ada dan dipilih.`);
      return;
    }

    const theme = EXTRA_PASTEL_THEMES[(categories.length - DEFAULT_CATEGORIES.length) % EXTRA_PASTEL_THEMES.length];
    const nextList = [...categories, { slug, label, ...theme }];
    saveCategories(nextList);
    renderCategorySelectOptions(slug);
    renderAdminFilterTabs();
    newCategoryWrap.classList.add("is-hidden");
    newCategoryInput.value = "";
    showToast(`✓ Category "${label}" ditambahkan!`);
  }

  saveNewCategoryBtn.addEventListener("click", handleAddNewCategory);
  newCategoryInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddNewCategory();
    }
  });

  addVariantRowBtn.addEventListener("click", () => addVariantRow());

  productForm.querySelectorAll('input[name="productType"]').forEach((radio) => {
    radio.addEventListener("change", () => syncTypeAndModeUI(true));
  });

  productForm.querySelectorAll('input[name="variantMode"]').forEach((radio) => {
    radio.addEventListener("change", () => syncTypeAndModeUI(false));
  });

  // Image Source Mode (Upload vs URL)
  function getSelectedImageSource() {
    const checked = productForm.querySelector('input[name="imageSource"]:checked');
    return checked ? checked.value : "upload";
  }

  function syncImageSourceUI() {
    const isUrl = getSelectedImageSource() === "url";
    imageUploadPanel.classList.toggle("is-hidden", isUrl);
    imageUrlPanel.classList.toggle("is-hidden", !isUrl);
  }

  function setImagePreview(src, label) {
    if (!src) {
      imagePreviewWrap.classList.add("is-hidden");
      imagePreviewImg.onerror = null;
      imagePreviewImg.onload = null;
      imagePreviewImg.src = "";
      return;
    }
    const resolved = resolveAdminImageSrc(src);
    imagePreviewImg.onload = () => {
      imagePreviewText.textContent = label || "✓ Gambar berhasil dimuat";
      imagePreviewText.style.color = "";
    };
    imagePreviewImg.onerror = () => {
      imagePreviewText.textContent =
        "⚠ URL gambar tidak dapat dimuat (pastikan pakai Copy Image Address langsung ke gambar)";
      imagePreviewText.style.color = "#dc2626";
    };
    imagePreviewImg.src = resolved;
    imagePreviewText.textContent = label || src;
    imagePreviewText.style.color = "";
    imagePreviewWrap.classList.remove("is-hidden");
  }

  productForm.querySelectorAll('input[name="imageSource"]').forEach((radio) => {
    radio.addEventListener("change", syncImageSourceUI);
  });

  if (fieldImageUrl) {
    fieldImageUrl.addEventListener("input", () => {
      const url = normalizeExternalUrl(fieldImageUrl.value);
      fieldImage.value = url;
      if (url) {
        setImagePreview(url, "✓ Preview dari URL gambar");
      } else {
        setImagePreview("", "");
      }
    });
  }

  if (clearImageBtn) {
    clearImageBtn.addEventListener("click", () => {
      fieldImage.value = "";
      fieldImageUrl.value = "";
      fieldImageFile.value = "";
      setImagePreview("", "");
    });
  }

  // Direct Image Upload via Supabase Storage (or local server.py fallback)
  if (fieldImageFile) {
    fieldImageFile.addEventListener("change", async () => {
      const file = fieldImageFile.files && fieldImageFile.files[0];
      if (!file) return;

      const previewUrl = URL.createObjectURL(file);
      imagePreviewImg.src = previewUrl;
      imagePreviewText.textContent = `Mengupload ${file.name}...`;
      imagePreviewText.style.color = "";
      imagePreviewWrap.classList.remove("is-hidden");

      try {
        const result = await window.DearUmaiDB.uploadImage(file);
        fieldImage.value = result.path;
        imagePreviewText.textContent = `✓ Terupload (${result.filename})`;
        showToast(`✓ Foto "${result.filename}" berhasil diupload!`);
      } catch (err) {
        imagePreviewText.textContent =
          "Gagal upload. Isi konfigurasi Supabase di supabase-client.js atau jalankan ./start-preview.sh.";
        imagePreviewText.style.color = "#dc2626";
        showToast("⚠ Gagal upload foto");
      } finally {
        fieldImageFile.value = "";
      }
    });
  }

  // Open Add / Edit / View / Delete Modals
  function openAddProductModal() {
    productForm.reset();
    clearFormValidation();
    fieldImage.value = "";
    fieldImageUrl.value = "";
    setImagePreview("", "");
    productForm.querySelector('input[name="imageSource"][value="upload"]').checked = true;
    syncImageSourceUI();
    editProductId.value = "";
    productFormTitle.textContent = "Tambah Produk";

    productForm.querySelector('input[name="productType"][value="makanan"]').checked = true;
    productForm.querySelector('input[name="variantMode"][value="non-varian"]').checked = true;
    newCategoryWrap.classList.add("is-hidden");
    renderCategorySelectOptions("dimsum");
    fieldSatuan.value = "pcs";
    fieldPrice.value = "";
    fieldStock.value = "";
    fieldMeasure.value = "";

    variantRowsContainer.innerHTML = "";
    categorySelections = [""];
    renderCategoryRows();
    syncTypeAndModeUI(false);

    openModal(productFormModal);
    setTimeout(() => fieldName.focus(), 100);
  }

  function openEditProductModal(id) {
    const item = products.find((p) => p.id === id);
    if (!item) return;

    productForm.reset();
    clearFormValidation();
    editProductId.value = item.id;
    productFormTitle.textContent = "Edit Produk";

    fieldName.value = item.name || "";
    const existingImg = item.image || "";
    fieldImage.value = existingImg;
    const isExternalUrl = /^https?:\/\//i.test(existingImg);
    productForm.querySelector(`input[name="imageSource"][value="${isExternalUrl ? "url" : "upload"}"]`).checked = true;
    fieldImageUrl.value = isExternalUrl ? existingImg : "";
    syncImageSourceUI();
    if (existingImg) {
      setImagePreview(existingImg, isExternalUrl ? "Foto dari URL" : `Foto saat ini (${existingImg.split("/").pop()})`);
    } else {
      setImagePreview("", "");
    }
    fieldDesc.value = item.description || "";

    const pType = item.productType === "minuman" ? "minuman" : "makanan";
    productForm.querySelector(`input[name="productType"][value="${pType}"]`).checked = true;
    newCategoryWrap.classList.add("is-hidden");
    renderCategorySelectOptions(item.category || (pType === "minuman" ? "minuman" : "dimsum"));

    const mode = item.variantMode === "varian" || (item.options && item.options.length > 0) ? "varian" : "non-varian";
    productForm.querySelector(`input[name="variantMode"][value="${mode}"]`).checked = true;
    fieldSatuan.value = item.satuan || (pType === "minuman" ? "ml" : "pcs");

    fieldPrice.value = item.price ?? "";
    fieldStock.value = item.stock ?? 0;
    fieldMeasure.value = item.measure ?? "";

    variantRowsContainer.innerHTML = "";
    if (mode === "varian" && Array.isArray(item.options) && item.options.length > 0) {
      item.options.forEach((opt) =>
        addVariantRow({ label: opt.label, price: opt.price, stock: opt.stock ?? 0 })
      );
    }

    categorySelections =
      Array.isArray(item.badges) && item.badges.length > 0 ? [...item.badges] : [""];
    renderCategoryRows();
    syncTypeAndModeUI(false);

    openModal(productFormModal);
  }

  function openDetailModal(id) {
    const item = products.find((p) => p.id === id);
    if (!item) return;
    currentDetailId = id;

    const imgSrc = resolveAdminImageSrc(item.image);
    const dummySrc = getAdminDummyImage(item);
    const typeLabel = item.productType === "minuman" ? "Minuman" : "Makanan";
    const measureKey = item.productType === "minuman" ? "Ukuran" : "Isi";
    const isVarian = item.variantMode === "varian" && Array.isArray(item.options) && item.options.length > 0;

    const variantsTableHtml = isVarian
      ? `
        <table class="detail-variants-table">
          <thead>
            <tr>
              <th>Nama Varian</th>
              <th>Harga</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            ${item.options
              .map(
                (o) => `
              <tr>
                <td>${o.label}</td>
                <td><strong>${formatRupiah(o.price)}</strong></td>
                <td>${o.stock ?? 0} ${item.satuan || ""}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      `
      : "";

    detailModalBody.innerHTML = `
      <div class="detail-hero">
        <img src="${imgSrc || dummySrc}" alt="${item.name}" class="detail-img" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src='${dummySrc}';" />
        <div>
          <h3 class="detail-name">${item.name}</h3>
          <div class="detail-badges">${renderBadgesHtml(item.badges) || '<span style="font-size:0.84rem;color:#6b7280;">Tanpa Badge</span>'}</div>
          <p style="font-size:0.9rem;color:#4b5563;">${item.description || "Tidak ada deskripsi."}</p>
        </div>
      </div>

      <div class="detail-list">
        <div class="detail-list__item">
          <span>Tipe Produk</span>
          <strong>${typeLabel}</strong>
        </div>
        <div class="detail-list__item">
          <span>Category</span>
          <strong>${getCategoryLabel(item.category)}</strong>
        </div>
        <div class="detail-list__item">
          <span>Opsi Produk</span>
          <strong>${isVarian ? "Varian" : "Non Varian"}</strong>
        </div>
        <div class="detail-list__item">
          <span>Satuan</span>
          <strong>${item.satuan || "-"}</strong>
        </div>
        ${
          !isVarian
            ? `
          <div class="detail-list__item">
            <span>Harga</span>
            <strong>${formatRupiah(item.price)}</strong>
          </div>
          <div class="detail-list__item">
            <span>Stock</span>
            <strong>${item.stock ?? 0}</strong>
          </div>
          <div class="detail-list__item">
            <span>${measureKey}</span>
            <strong>${item.measure || "-"} ${item.satuan || ""}</strong>
          </div>
        `
            : `
          <div class="detail-list__item">
            <span>Rentang Harga</span>
            <strong>${getProductPriceSummary(item)}</strong>
          </div>
          <div class="detail-list__item">
            <span>Total Stock</span>
            <strong>${getProductTotalStock(item)}</strong>
          </div>
        `
        }
        <div class="detail-list__item">
          <span>Path Image</span>
          <strong style="font-size:0.82rem;word-break:break-all;">${item.image}</strong>
        </div>
      </div>

      ${variantsTableHtml}
    `;

    openModal(detailModal);
  }

  function openDeleteModal(id) {
    const item = products.find((p) => p.id === id);
    if (!item) return;
    pendingDeleteType = "product";
    pendingDeleteId = id;
    if (deleteModalTitle) deleteModalTitle.textContent = "Hapus Produk";
    if (deleteModalQuestion) deleteModalQuestion.textContent = "Apakah Anda yakin ingin menghapus produk ini?";
    deleteTargetName.textContent = `"${item.name}"`;
    openModal(deleteModal);
  }

  // =========================================================================
  // TESTIMONIALS MANAGEMENT (TABLE + ADD / EDIT / DELETE)
  // =========================================================================
  function switchAdminView(view) {
    activeView = view;
    productsView.classList.toggle("is-hidden", view !== "products");
    testimonialsView.classList.toggle("is-hidden", view !== "testimonials");
    if (othersView) othersView.classList.toggle("is-hidden", view !== "others");
    if (accountsView) accountsView.classList.toggle("is-hidden", view !== "accounts");
    navProductsBtn.classList.toggle("is-active", view === "products");
    navTestimonialsBtn.classList.toggle("is-active", view === "testimonials");
    if (navOthersBtn) navOthersBtn.classList.toggle("is-active", view === "others");
    if (navAccountsBtn) navAccountsBtn.classList.toggle("is-active", view === "accounts");
    if (view === "testimonials") renderTestimonialsTable();
    if (view === "others") {
      renderSocialsTable();
      renderPaymentsTable();
      renderGalleryGrid();
    }
    if (view === "accounts") {
      refreshAdmins();
    }
  }

  function setStarPickerValue(val) {
    const rating = Math.max(1, Math.min(5, Number(val) || 5));
    fieldTestiRating.value = String(rating);
    starPickerLabel.textContent = `${rating} / 5`;
    starPicker.querySelectorAll(".star-btn").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.star) <= rating);
    });
  }

  function renderTestimonialsTable() {
    if (!testimonialsTableBody) return;
    testimonialCountText.textContent = `Total ${testimonials.length} testimoni pelanggan terdaftar`;

    if (testimonials.length === 0) {
      testimonialsTableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; padding: 36px 16px; color: #5b6078;">
            Belum ada testimoni. Klik <strong>+ Tambah Testimoni</strong> untuk menambahkan.
          </td>
        </tr>
      `;
      return;
    }

    testimonialsTableBody.innerHTML = testimonials
      .map((t, idx) => {
        const rating = Math.max(1, Math.min(5, Number(t.rating) || 5));
        const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
        return `
        <tr>
          <td><strong>${idx + 1}</strong></td>
          <td><strong>${t.author}</strong></td>
          <td>
            <span class="table-stars" aria-label="${rating} dari 5 bintang">${stars}</span>
            <span class="table-rating-num">${rating} / 5</span>
          </td>
          <td>${t.quote}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="icon-btn icon-btn--edit" data-testi-action="edit" data-id="${t.id}" title="Edit Testimoni" aria-label="Edit testimoni ${t.author}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
              <button type="button" class="icon-btn icon-btn--delete" data-testi-action="delete" data-id="${t.id}" title="Hapus Testimoni" aria-label="Hapus testimoni ${t.author}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  <line x1="10" y1="11" x2="10" y2="17" />
                  <line x1="14" y1="11" x2="14" y2="17" />
                </svg>
              </button>
            </div>
          </td>
        </tr>
      `;
      })
      .join("");
  }

  function clearTestimonialValidation() {
    testimonialFormError.textContent = "";
    testimonialForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
  }

  function openAddTestimonialModal() {
    testimonialForm.reset();
    clearTestimonialValidation();
    editTestimonialId.value = "";
    testimonialFormTitle.textContent = "Tambah Testimoni";
    setStarPickerValue(5);
    openModal(testimonialFormModal);
    setTimeout(() => fieldTestiName.focus(), 100);
  }

  function openEditTestimonialModal(id) {
    const t = testimonials.find((item) => item.id === id);
    if (!t) return;
    testimonialForm.reset();
    clearTestimonialValidation();
    editTestimonialId.value = t.id;
    testimonialFormTitle.textContent = "Edit Testimoni";
    fieldTestiName.value = t.author || "";
    fieldTestiQuote.value = t.quote || "";
    setStarPickerValue(t.rating || 5);
    openModal(testimonialFormModal);
  }

  function openDeleteTestimonialModal(id) {
    const t = testimonials.find((item) => item.id === id);
    if (!t) return;
    pendingDeleteType = "testimonial";
    pendingDeleteId = id;
    if (deleteModalTitle) deleteModalTitle.textContent = "Hapus Testimoni";
    if (deleteModalQuestion) deleteModalQuestion.textContent = "Apakah Anda yakin ingin menghapus testimoni ini?";
    deleteTargetName.textContent = `"${t.author}"`;
    openModal(deleteModal);
  }

  if (navProductsBtn) navProductsBtn.addEventListener("click", () => switchAdminView("products"));
  if (navTestimonialsBtn) navTestimonialsBtn.addEventListener("click", () => switchAdminView("testimonials"));
  if (navOthersBtn) navOthersBtn.addEventListener("click", () => switchAdminView("others"));
  if (navAccountsBtn) navAccountsBtn.addEventListener("click", () => switchAdminView("accounts"));
  if (openAddTestimonialBtn) openAddTestimonialBtn.addEventListener("click", openAddTestimonialModal);

  // =========================================================================
  // OTHERS MANAGEMENT: SOSMED & PEMBAYARAN
  // =========================================================================
  async function uploadFileToServer(file, onStart, onDone, onError) {
    const previewUrl = URL.createObjectURL(file);
    if (onStart) onStart(previewUrl);
    try {
      const result = await window.DearUmaiDB.uploadImage(file);
      if (onDone) onDone(result);
    } catch (err) {
      if (onError) onError(err);
    }
  }

  // --- SOSMED ---
  function renderSocialIconPicker(selectedKey) {
    if (!socialIconPicker) return;
    socialIconPicker.innerHTML = Object.entries(SOCIAL_ICONS)
      .map(
        ([key, meta]) => `
      <button type="button" class="icon-choice ${key === selectedKey ? "is-selected" : ""}" data-icon-key="${key}">
        <span class="table-logo-badge" style="width:34px;height:34px;background:${meta.bg};color:${meta.color};">${meta.svg}</span>
        <span>${meta.label}</span>
      </button>
    `
      )
      .join("");
  }

  function getSelectedSocialLogoMode() {
    const checked = socialForm.querySelector('input[name="socialLogoMode"]:checked');
    return checked ? checked.value : "icon";
  }

  function syncSocialLogoUI() {
    const isUpload = getSelectedSocialLogoMode() === "upload";
    socialIconPanel.classList.toggle("is-hidden", isUpload);
    socialUploadPanel.classList.toggle("is-hidden", !isUpload);
  }

  function renderSocialsTable() {
    if (!socialsTableBody) return;
    socialCountText.textContent = `Total ${socials.length} sosmed terdaftar`;
    if (socials.length === 0) {
      socialsTableBody.innerHTML = `
        <tr><td colspan="5" style="text-align:center;padding:30px;color:#5b6078;">
          Belum ada sosmed. Klik <strong>+ Tambah Sosmed</strong> untuk menambahkan.
        </td></tr>
      `;
      return;
    }

    socialsTableBody.innerHTML = socials
      .map((s, idx) => {
        let logoHtml = "";
        if (s.logoMode === "upload" && s.logoImage) {
          logoHtml = `<span class="table-logo-badge"><img src="${resolveAdminImageSrc(s.logoImage)}" alt="${s.name}" /></span>`;
        } else {
          const meta = SOCIAL_ICONS[s.icon] || SOCIAL_ICONS.website;
          logoHtml = `<span class="table-logo-badge" style="background:${meta.bg};color:${meta.color};">${meta.svg}</span>`;
        }
        return `
        <tr>
          <td><strong>${idx + 1}</strong></td>
          <td>${logoHtml}</td>
          <td><strong>${s.name}</strong></td>
          <td><a href="${s.url}" target="_blank" rel="noopener" style="color:var(--cocoa);word-break:break-all;">${s.url}</a></td>
          <td>
            <div class="table-actions">
              <button type="button" class="icon-btn icon-btn--edit" data-social-action="edit" data-id="${s.id}" title="Edit Sosmed" aria-label="Edit ${s.name}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button type="button" class="icon-btn icon-btn--delete" data-social-action="delete" data-id="${s.id}" title="Hapus Sosmed" aria-label="Hapus ${s.name}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
      })
      .join("");
  }

  function openAddSocialModal() {
    socialForm.reset();
    socialFormError.textContent = "";
    socialForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    editSocialId.value = "";
    socialFormTitle.textContent = "Tambah Sosmed";
    socialForm.querySelector('input[name="socialLogoMode"][value="icon"]').checked = true;
    fieldSocialIcon.value = "instagram";
    fieldSocialLogoImage.value = "";
    socialLogoPreviewWrap.classList.add("is-hidden");
    renderSocialIconPicker("instagram");
    syncSocialLogoUI();
    openModal(socialFormModal);
    setTimeout(() => fieldSocialName.focus(), 100);
  }

  function openEditSocialModal(id) {
    const s = socials.find((item) => item.id === id);
    if (!s) return;
    socialForm.reset();
    socialFormError.textContent = "";
    socialForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    editSocialId.value = s.id;
    socialFormTitle.textContent = "Edit Sosmed";
    fieldSocialName.value = s.name || "";
    fieldSocialUrl.value = s.url || "";
    const mode = s.logoMode === "upload" ? "upload" : "icon";
    socialForm.querySelector(`input[name="socialLogoMode"][value="${mode}"]`).checked = true;
    fieldSocialIcon.value = s.icon || "instagram";
    fieldSocialLogoImage.value = s.logoImage || "";
    renderSocialIconPicker(fieldSocialIcon.value);
    if (s.logoImage) {
      socialLogoPreviewImg.src = resolveAdminImageSrc(s.logoImage);
      socialLogoPreviewText.textContent = `Logo saat ini (${s.logoImage.split("/").pop()})`;
      socialLogoPreviewWrap.classList.remove("is-hidden");
    } else {
      socialLogoPreviewWrap.classList.add("is-hidden");
    }
    syncSocialLogoUI();
    openModal(socialFormModal);
  }

  function openDeleteSocialModal(id) {
    const s = socials.find((item) => item.id === id);
    if (!s) return;
    pendingDeleteType = "social";
    pendingDeleteId = id;
    if (deleteModalTitle) deleteModalTitle.textContent = "Hapus Sosmed";
    if (deleteModalQuestion) deleteModalQuestion.textContent = "Apakah Anda yakin ingin menghapus sosmed ini?";
    deleteTargetName.textContent = `"${s.name}"`;
    openModal(deleteModal);
  }

  if (openAddSocialBtn) openAddSocialBtn.addEventListener("click", openAddSocialModal);
  if (socialForm) {
    socialForm.querySelectorAll('input[name="socialLogoMode"]').forEach((r) =>
      r.addEventListener("change", syncSocialLogoUI)
    );
    socialIconPicker.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-icon-key]");
      if (!btn) return;
      fieldSocialIcon.value = btn.dataset.iconKey;
      renderSocialIconPicker(btn.dataset.iconKey);
    });
    fieldSocialLogoFile.addEventListener("change", () => {
      const file = fieldSocialLogoFile.files && fieldSocialLogoFile.files[0];
      if (!file) return;
      uploadFileToServer(
        file,
        (dataUrl) => {
          socialLogoPreviewImg.src = dataUrl;
          socialLogoPreviewText.textContent = `Mengupload ${file.name}...`;
          socialLogoPreviewWrap.classList.remove("is-hidden");
        },
        (json) => {
          fieldSocialLogoImage.value = json.path;
          socialLogoPreviewText.textContent = `✓ Terupload (${json.filename})`;
          showToast("✓ Logo sosmed berhasil diupload!");
          fieldSocialLogoFile.value = "";
        },
        (err) => {
          socialLogoPreviewText.textContent = `Gagal upload: ${err && err.message ? err.message : "Periksa koneksi Supabase"}`;
          fieldSocialLogoFile.value = "";
        }
      );
    });
    clearSocialLogoBtn.addEventListener("click", () => {
      fieldSocialLogoImage.value = "";
      fieldSocialLogoFile.value = "";
      socialLogoPreviewWrap.classList.add("is-hidden");
    });
    socialForm.addEventListener("submit", (e) => {
      e.preventDefault();
      socialFormError.textContent = "";
      socialForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));

      const name = fieldSocialName.value.trim();
      const url = normalizeExternalUrl(fieldSocialUrl.value);
      const logoMode = getSelectedSocialLogoMode();
      const icon = fieldSocialIcon.value || "instagram";
      const logoImage = fieldSocialLogoImage.value.trim();

      const missing = [];
      if (!name) {
        fieldSocialName.classList.add("is-invalid");
        missing.push("Nama Sosmed");
      }
      if (!url) {
        fieldSocialUrl.classList.add("is-invalid");
        missing.push("URL");
      }
      if (logoMode === "upload" && !logoImage) {
        missing.push("Upload Logo");
      }
      if (missing.length > 0) {
        socialFormError.textContent = `Field wajib belum lengkap: ${missing.join(", ")}.`;
        return;
      }

      const editingId = editSocialId.value;
      const entry = {
        id: editingId || `soc-${Date.now()}`,
        name,
        url,
        logoMode,
        icon,
        logoImage: logoMode === "upload" ? logoImage : "",
      };
      if (editingId) {
        saveSocials(socials.map((s) => (s.id === editingId ? entry : s)));
        showToast(`✓ Sosmed "${name}" diperbarui!`);
      } else {
        saveSocials([...socials, entry]);
        showToast(`✓ Sosmed "${name}" ditambahkan!`);
      }
      closeAllModals();
      renderSocialsTable();
    });
  }

  if (socialsTableBody) {
    socialsTableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-social-action]");
      if (!btn) return;
      if (btn.dataset.socialAction === "edit") openEditSocialModal(btn.dataset.id);
      if (btn.dataset.socialAction === "delete") openDeleteSocialModal(btn.dataset.id);
    });
  }

  // --- PEMBAYARAN ---
  function getSelectedPaymentType() {
    const checked = paymentForm.querySelector('input[name="paymentType"]:checked');
    return checked ? checked.value : "transfer";
  }

  function syncPaymentTypeUI() {
    const isQris = getSelectedPaymentType() === "qris";
    paymentTransferPanel.classList.toggle("is-hidden", isQris);
    paymentQrisPanel.classList.toggle("is-hidden", !isQris);
  }

  function renderPaymentsTable() {
    if (!paymentsTableBody) return;
    paymentCountText.textContent = `Total ${payments.length} metode pembayaran terdaftar`;
    if (payments.length === 0) {
      paymentsTableBody.innerHTML = `
        <tr><td colspan="6" style="text-align:center;padding:30px;color:#5b6078;">
          Belum ada metode pembayaran. Klik <strong>+ Tambah Pembayaran</strong> untuk menambahkan.
        </td></tr>
      `;
      return;
    }

    paymentsTableBody.innerHTML = payments
      .map((p, idx) => {
        const logoHtml = p.logoImage
          ? `<span class="table-logo-badge"><img src="${resolveAdminImageSrc(p.logoImage)}" alt="${p.name}" /></span>`
          : `<span class="table-logo-badge">${(p.name || "PAY").slice(0, 3).toUpperCase()}</span>`;
        const isQris = p.type === "qris";
        const typeChip = isQris
          ? `<span class="type-chip type-chip--qris">QRIS</span>`
          : `<span class="type-chip type-chip--transfer">Transfer</span>`;
        const detailHtml = isQris
          ? p.qrisImage
            ? `<a href="${resolveAdminImageSrc(p.qrisImage)}" target="_blank" rel="noopener" title="Klik untuk perbesar QRIS"><img src="${resolveAdminImageSrc(p.qrisImage)}" alt="QRIS ${p.name}" class="table-qris-thumb" /></a>`
            : `<span style="color:#6b7280;">Belum ada gambar QRIS</span>`
          : `<strong>${p.accountNumber || "-"}</strong>${p.accountHolder ? `<div style="font-size:0.84rem;color:#5b6078;margin-top:2px;">a/n ${p.accountHolder}</div>` : ""}`;

        return `
        <tr>
          <td><strong>${idx + 1}</strong></td>
          <td>${logoHtml}</td>
          <td><strong>${p.name}</strong></td>
          <td>${typeChip}</td>
          <td>${detailHtml}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="icon-btn icon-btn--edit" data-payment-action="edit" data-id="${p.id}" title="Edit Pembayaran" aria-label="Edit ${p.name}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button type="button" class="icon-btn icon-btn--delete" data-payment-action="delete" data-id="${p.id}" title="Hapus Pembayaran" aria-label="Hapus ${p.name}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
      })
      .join("");
  }

  function openAddPaymentModal() {
    paymentForm.reset();
    paymentFormError.textContent = "";
    paymentForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    editPaymentId.value = "";
    paymentFormTitle.textContent = "Tambah Metode Pembayaran";
    paymentForm.querySelector('input[name="paymentType"][value="transfer"]').checked = true;
    fieldPaymentLogoImage.value = "";
    fieldPaymentQrisImage.value = "";
    paymentLogoPreviewWrap.classList.add("is-hidden");
    paymentQrisPreviewWrap.classList.add("is-hidden");
    syncPaymentTypeUI();
    openModal(paymentFormModal);
    setTimeout(() => fieldPaymentName.focus(), 100);
  }

  function openEditPaymentModal(id) {
    const p = payments.find((item) => item.id === id);
    if (!p) return;
    paymentForm.reset();
    paymentFormError.textContent = "";
    paymentForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    editPaymentId.value = p.id;
    paymentFormTitle.textContent = "Edit Metode Pembayaran";
    fieldPaymentName.value = p.name || "";
    const pType = p.type === "qris" ? "qris" : "transfer";
    paymentForm.querySelector(`input[name="paymentType"][value="${pType}"]`).checked = true;
    fieldPaymentAccount.value = p.accountNumber || "";
    if (fieldPaymentHolder) fieldPaymentHolder.value = p.accountHolder || "";

    fieldPaymentLogoImage.value = p.logoImage || "";
    if (p.logoImage) {
      paymentLogoPreviewImg.src = resolveAdminImageSrc(p.logoImage);
      paymentLogoPreviewText.textContent = `Logo saat ini (${p.logoImage.split("/").pop()})`;
      paymentLogoPreviewWrap.classList.remove("is-hidden");
    } else {
      paymentLogoPreviewWrap.classList.add("is-hidden");
    }

    fieldPaymentQrisImage.value = p.qrisImage || "";
    if (p.qrisImage) {
      paymentQrisPreviewImg.src = resolveAdminImageSrc(p.qrisImage);
      paymentQrisPreviewText.textContent = `QRIS saat ini (${p.qrisImage.split("/").pop()})`;
      paymentQrisPreviewWrap.classList.remove("is-hidden");
    } else {
      paymentQrisPreviewWrap.classList.add("is-hidden");
    }

    syncPaymentTypeUI();
    openModal(paymentFormModal);
  }

  function openDeletePaymentModal(id) {
    const p = payments.find((item) => item.id === id);
    if (!p) return;
    pendingDeleteType = "payment";
    pendingDeleteId = id;
    if (deleteModalTitle) deleteModalTitle.textContent = "Hapus Metode Pembayaran";
    if (deleteModalQuestion) deleteModalQuestion.textContent = "Apakah Anda yakin ingin menghapus metode pembayaran ini?";
    deleteTargetName.textContent = `"${p.name}"`;
    openModal(deleteModal);
  }

  if (openAddPaymentBtn) openAddPaymentBtn.addEventListener("click", openAddPaymentModal);
  if (paymentForm) {
    paymentForm.querySelectorAll('input[name="paymentType"]').forEach((r) =>
      r.addEventListener("change", syncPaymentTypeUI)
    );
    fieldPaymentLogoFile.addEventListener("change", () => {
      const file = fieldPaymentLogoFile.files && fieldPaymentLogoFile.files[0];
      if (!file) return;
      uploadFileToServer(
        file,
        (dataUrl) => {
          paymentLogoPreviewImg.src = dataUrl;
          paymentLogoPreviewText.textContent = `Mengupload ${file.name}...`;
          paymentLogoPreviewWrap.classList.remove("is-hidden");
        },
        (json) => {
          fieldPaymentLogoImage.value = json.path;
          paymentLogoPreviewText.textContent = `✓ Terupload (${json.filename})`;
          showToast("✓ Logo pembayaran berhasil diupload!");
          fieldPaymentLogoFile.value = "";
        },
        (err) => {
          paymentLogoPreviewText.textContent = `Gagal upload: ${err && err.message ? err.message : "Periksa koneksi Supabase"}`;
          fieldPaymentLogoFile.value = "";
        }
      );
    });
    clearPaymentLogoBtn.addEventListener("click", () => {
      fieldPaymentLogoImage.value = "";
      fieldPaymentLogoFile.value = "";
      paymentLogoPreviewWrap.classList.add("is-hidden");
    });

    fieldPaymentQrisFile.addEventListener("change", () => {
      const file = fieldPaymentQrisFile.files && fieldPaymentQrisFile.files[0];
      if (!file) return;
      uploadFileToServer(
        file,
        (dataUrl) => {
          paymentQrisPreviewImg.src = dataUrl;
          paymentQrisPreviewText.textContent = `Mengupload ${file.name}...`;
          paymentQrisPreviewWrap.classList.remove("is-hidden");
        },
        (json) => {
          fieldPaymentQrisImage.value = json.path;
          paymentQrisPreviewText.textContent = `✓ Terupload (${json.filename})`;
          showToast("✓ Gambar QRIS berhasil diupload!");
          fieldPaymentQrisFile.value = "";
        },
        (err) => {
          paymentQrisPreviewText.textContent = `Gagal upload: ${err && err.message ? err.message : "Periksa koneksi Supabase"}`;
          fieldPaymentQrisFile.value = "";
        }
      );
    });
    clearPaymentQrisBtn.addEventListener("click", () => {
      fieldPaymentQrisImage.value = "";
      fieldPaymentQrisFile.value = "";
      paymentQrisPreviewWrap.classList.add("is-hidden");
    });

    paymentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      paymentFormError.textContent = "";
      paymentForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));

      const name = fieldPaymentName.value.trim();
      const type = getSelectedPaymentType();
      const logoImage = type === "qris" ? fieldPaymentLogoImage.value.trim() : "";
      const accountNumber = fieldPaymentAccount.value.trim();
      const accountHolder = fieldPaymentHolder ? fieldPaymentHolder.value.trim() : "";
      const qrisImage = fieldPaymentQrisImage.value.trim();

      const missing = [];
      if (!name) {
        fieldPaymentName.classList.add("is-invalid");
        missing.push("Nama Metode Pembayaran");
      }
      if (type === "transfer") {
        if (!accountNumber) {
          fieldPaymentAccount.classList.add("is-invalid");
          missing.push("Nomor Rekening");
        }
        if (!accountHolder) {
          if (fieldPaymentHolder) fieldPaymentHolder.classList.add("is-invalid");
          missing.push("Nama Pemilik Rekening");
        }
      }
      if (type === "qris" && !qrisImage) {
        missing.push("Upload Gambar QRIS");
      }
      if (missing.length > 0) {
        paymentFormError.textContent = `Field wajib belum lengkap: ${missing.join(", ")}.`;
        return;
      }

      const editingId = editPaymentId.value;
      const entry = {
        id: editingId || `pay-${Date.now()}`,
        name,
        logoImage,
        type,
        accountNumber: type === "transfer" ? accountNumber : "",
        accountHolder: type === "transfer" ? accountHolder : "",
        qrisImage: type === "qris" ? qrisImage : "",
      };
      if (editingId) {
        savePayments(payments.map((p) => (p.id === editingId ? entry : p)));
        showToast(`✓ Metode pembayaran "${name}" diperbarui!`);
      } else {
        savePayments([...payments, entry]);
        showToast(`✓ Metode pembayaran "${name}" ditambahkan!`);
      }
      closeAllModals();
      renderPaymentsTable();
    });
  }

  if (paymentsTableBody) {
    paymentsTableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-payment-action]");
      if (!btn) return;
      if (btn.dataset.paymentAction === "edit") openEditPaymentModal(btn.dataset.id);
      if (btn.dataset.paymentAction === "delete") openDeletePaymentModal(btn.dataset.id);
    });
  }

  // --- GALERI MOMEN (UPLOAD FOTO) ---
  function renderGalleryGrid() {
    if (!galleryCmsGrid) return;
    if (galleryCountText) {
      galleryCountText.textContent =
        gallery.length > 0
          ? `Total ${gallery.length} foto galeri terupload`
          : "Belum ada foto galeri khusus (otomatis memakai foto produk di halaman utama)";
    }

    if (gallery.length === 0) {
      galleryCmsGrid.innerHTML = `
        <div class="gallery-cms-empty">
          Belum ada foto galeri khusus. Klik <strong>+ Upload Foto Galeri</strong> untuk menambahkan foto momen Dear Umai!
        </div>
      `;
      return;
    }

    galleryCmsGrid.innerHTML = gallery
      .map(
        (g) => `
      <div class="gallery-cms-item">
        <img src="${resolveAdminImageSrc(g.image)}" alt="Galeri Dear Umai" referrerpolicy="no-referrer" />
        <button type="button" class="gallery-cms-del" data-gallery-del="${g.id}" title="Hapus foto" aria-label="Hapus foto galeri">✕</button>
      </div>
    `
      )
      .join("");
  }

  if (galleryUploadInput) {
    galleryUploadInput.addEventListener("change", () => {
      const files = Array.from(galleryUploadInput.files || []);
      if (files.length === 0) return;

      let uploadedCount = 0;
      files.forEach((file) => {
        uploadFileToServer(
          file,
          null,
          (json) => {
            saveGallery([{ id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, image: json.path }, ...gallery]);
            uploadedCount += 1;
            renderGalleryGrid();
            if (uploadedCount === files.length) {
              showToast(`✓ ${uploadedCount} foto galeri berhasil diupload!`);
            }
          },
          (err) => {
            showToast(`⚠ Gagal upload: ${err && err.message ? err.message : "Periksa Supabase"}`);
          }
        );
      });
      galleryUploadInput.value = "";
    });
  }

  if (galleryCmsGrid) {
    galleryCmsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-del]");
      if (!btn) return;
      const id = btn.dataset.galleryDel;
      saveGallery(gallery.filter((g) => g.id !== id));
      renderGalleryGrid();
      showToast("✓ Foto galeri dihapus.");
    });
  }

  if (starPicker) {
    starPicker.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-star]");
      if (btn) setStarPickerValue(btn.dataset.star);
    });
  }

  if (testimonialsTableBody) {
    testimonialsTableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-testi-action]");
      if (!btn) return;
      const { testiAction, id } = btn.dataset;
      if (testiAction === "edit") openEditTestimonialModal(id);
      if (testiAction === "delete") openDeleteTestimonialModal(id);
    });
  }

  if (testimonialForm) {
    testimonialForm.addEventListener("input", (e) => {
      if (e.target.classList.contains("is-invalid")) {
        e.target.classList.remove("is-invalid");
      }
    });

    testimonialForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearTestimonialValidation();

      const author = fieldTestiName.value.trim();
      const rating = Math.max(1, Math.min(5, Number(fieldTestiRating.value) || 5));
      const quote = fieldTestiQuote.value.trim();

      const missing = [];
      let firstInvalid = null;
      if (!author) {
        fieldTestiName.classList.add("is-invalid");
        firstInvalid = firstInvalid || fieldTestiName;
        missing.push("Nama");
      }
      if (!quote) {
        fieldTestiQuote.classList.add("is-invalid");
        firstInvalid = firstInvalid || fieldTestiQuote;
        missing.push("Isi Testimoni");
      }
      if (missing.length > 0) {
        testimonialFormError.textContent = `Field wajib belum lengkap: ${missing.join(", ")}.`;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const editingId = editTestimonialId.value;
      if (editingId) {
        const updated = testimonials.map((t) =>
          t.id === editingId ? { ...t, author: author.toUpperCase(), rating, quote } : t
        );
        saveTestimonials(updated);
        showToast(`✓ Testimoni "${author}" diperbarui!`);
      } else {
        const palette = TESTIMONIAL_PALETTES[testimonials.length % TESTIMONIAL_PALETTES.length];
        const newEntry = {
          id: `testi-${Date.now()}`,
          author: author.toUpperCase(),
          rating,
          quote,
          ...palette,
        };
        saveTestimonials([newEntry, ...testimonials]);
        showToast(`✓ Testimoni "${author}" ditambahkan!`);
      }

      closeAllModals();
      renderTestimonialsTable();
    });
  }

  function clearFormValidation() {
    productFormError.textContent = "";
    productForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
  }

  productForm.addEventListener("input", (e) => {
    if (e.target.classList.contains("is-invalid")) {
      e.target.classList.remove("is-invalid");
    }
  });

  // =========================================================================
  // SUBMIT ADD / EDIT PRODUCT
  // =========================================================================
  productForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormValidation();

    const name = fieldName.value.trim();
    const imageSource = getSelectedImageSource();
    const rawImage = imageSource === "url" ? fieldImageUrl.value.trim() : fieldImage.value.trim();
    const description = fieldDesc.value.trim();
    const productType = getSelectedProductType();
    const storeTab = fieldStoreTab.value;
    const variantMode = getSelectedVariantMode();
    const satuan = fieldSatuan.value.trim();

    const missingFields = [];
    let firstInvalidEl = null;
    const markInvalid = (el, label) => {
      if (el) {
        el.classList.add("is-invalid");
        if (!firstInvalidEl) firstInvalidEl = el;
      }
      missingFields.push(label);
    };

    if (!name) markInvalid(fieldName, "Nama Produk");
    if (!storeTab) markInvalid(fieldStoreTab, "Category");
    if (!satuan) markInvalid(fieldSatuan, "Satuan");

    let price = 0;
    let stock = 0;
    let measure = "";
    let options = [];
    let unitText = "";

    if (variantMode === "varian") {
      const rows = Array.from(variantRowsContainer.querySelectorAll(".variant-row"));
      if (rows.length === 0) {
        missingFields.push("Minimal 1 Varian");
      } else {
        rows.forEach((r, i) => {
          const nameEl = r.querySelector(".var-name");
          const priceEl = r.querySelector(".var-price");
          const stockEl = r.querySelector(".var-stock");

          const vName = nameEl.value.trim();
          const vPriceRaw = priceEl.value.trim();
          const vStockRaw = stockEl.value.trim();
          const vPrice = Number(vPriceRaw);
          const vStock = Number(vStockRaw);

          if (!vName) markInvalid(nameEl, `Nama Varian #${i + 1}`);
          if (vPriceRaw === "" || Number.isNaN(vPrice) || vPrice < 0) markInvalid(priceEl, `Harga Varian #${i + 1}`);
          if (vStockRaw === "" || Number.isNaN(vStock) || vStock < 0) markInvalid(stockEl, `Stock Varian #${i + 1}`);

          options.push({
            id: `var-${i + 1}-${Date.now()}`,
            label: vName,
            price: vPrice,
            stock: vStock,
          });
        });
      }

      if (missingFields.length === 0 && options.length > 0) {
        price = Math.min(...options.map((o) => o.price));
        stock = options.reduce((sum, o) => sum + o.stock, 0);
        unitText = `${options.length} Pilihan Varian (${satuan})`;
      }
    } else {
      const priceRaw = fieldPrice.value.trim();
      const stockRaw = fieldStock.value.trim();
      measure = fieldMeasure.value.trim();
      price = Number(priceRaw);
      stock = Number(stockRaw);

      if (priceRaw === "" || Number.isNaN(price) || price < 0) markInvalid(fieldPrice, "Harga Produk");
      if (stockRaw === "" || Number.isNaN(stock) || stock < 0) markInvalid(fieldStock, "Stock");
      if (!measure) markInvalid(fieldMeasure, productType === "minuman" ? "Ukuran" : "Isi");

      unitText =
        productType === "minuman" ? `${measure} ${satuan}` : `Isi ${measure} ${satuan}`;
    }

    if (missingFields.length > 0) {
      productFormError.textContent = `Field wajib belum lengkap: ${missingFields.join(", ")}.`;
      if (firstInvalidEl) {
        firstInvalidEl.focus();
        firstInvalidEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    // Image is optional: supports uploaded path (assets/...) or external URL (https://...)
    const imagePath = !rawImage
      ? ""
      : imageSource === "url"
      ? normalizeExternalUrl(rawImage)
      : /^https?:\/\//i.test(rawImage) || /^data:image\//i.test(rawImage) || rawImage.startsWith("assets/")
      ? rawImage
      : `assets/products/${normalizeImageFileName(rawImage)}`;

    const badges = categorySelections.filter(Boolean);

    const editingId = editProductId.value;
    const payload = {
      id: editingId || `prod-${Date.now()}`,
      name,
      category: storeTab,
      categoryLabel: getCategoryLabel(storeTab),
      productType,
      variantMode,
      satuan,
      measure,
      price,
      stock,
      unit: unitText,
      badges,
      description: description || `${name} buatan dapur rumahan Dear Umai.`,
      image: imagePath,
      optionLabel: variantMode === "varian" ? "Pilih Varian" : undefined,
      options: variantMode === "varian" ? options : [],
    };

    if (!categories.some((c) => c.slug === storeTab)) {
      const defCat = DEFAULT_CATEGORIES.find((c) => c.slug === storeTab);
      if (defCat) {
        saveCategories([...categories, { ...defCat }]);
      }
    }

    if (editingId) {
      const updated = products.map((p) => (p.id === editingId ? payload : p));
      saveProducts(updated);
      pruneUnusedCategories();
      showToast(`✓ Produk "${name}" berhasil diperbarui!`);
    } else {
      saveProducts([payload, ...products]);
      pruneUnusedCategories();
      showToast(`✓ Produk "${name}" berhasil ditambahkan!`);
    }

    closeAllModals();
    renderAdminFilterTabs();
    renderProductGrid();
  });

  // =========================================================================
  // EVENT LISTENERS
  // =========================================================================
  openAddProductBtn.addEventListener("click", openAddProductModal);

  adminFilterTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    adminFilterTabs.querySelectorAll(".tab-pill").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeFilter = btn.dataset.filter;
    renderProductGrid();
  });

  adminProductsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "view") openDetailModal(id);
    if (action === "edit") openEditProductModal(id);
    if (action === "delete") openDeleteModal(id);
  });

  detailEditBtn.addEventListener("click", () => {
    if (currentDetailId) openEditProductModal(currentDetailId);
  });

  detailDeleteBtn.addEventListener("click", () => {
    if (currentDetailId) openDeleteModal(currentDetailId);
  });

  cancelDeleteBtn.addEventListener("click", closeAllModals);

  confirmDeleteBtn.addEventListener("click", () => {
    if (!pendingDeleteId) return;
    if (pendingDeleteType === "testimonial") {
      const target = testimonials.find((t) => t.id === pendingDeleteId);
      saveTestimonials(testimonials.filter((t) => t.id !== pendingDeleteId));
      pendingDeleteId = null;
      closeAllModals();
      renderTestimonialsTable();
      showToast(`✓ Testimoni "${target ? target.author : ""}" dihapus.`);
      return;
    }
    if (pendingDeleteType === "social") {
      const target = socials.find((s) => s.id === pendingDeleteId);
      saveSocials(socials.filter((s) => s.id !== pendingDeleteId));
      pendingDeleteId = null;
      closeAllModals();
      renderSocialsTable();
      showToast(`✓ Sosmed "${target ? target.name : ""}" dihapus.`);
      return;
    }
    if (pendingDeleteType === "payment") {
      const target = payments.find((p) => p.id === pendingDeleteId);
      savePayments(payments.filter((p) => p.id !== pendingDeleteId));
      pendingDeleteId = null;
      closeAllModals();
      renderPaymentsTable();
      showToast(`✓ Pembayaran "${target ? target.name : ""}" dihapus.`);
      return;
    }
    if (pendingDeleteType === "account") {
      const targetUser = pendingDeleteId;
      pendingDeleteId = null;
      window.DearUmaiDB.deleteAdmin(targetUser)
        .then((list) => {
          admins = list;
          closeAllModals();
          renderAccountsTable();
          showToast(`✓ Akun "${targetUser}" dihapus.`);
        })
        .catch(() => {
          showToast("⚠ Gagal menghapus akun admin.");
        });
      return;
    }

    if (pendingDeleteType === "reset-products") {
      saveProducts([]);
      pruneUnusedCategories();
      pendingDeleteId = null;
      closeAllModals();
      renderAdminFilterTabs();
      renderProductGrid();
      showToast("✓ Semua produk berhasil dihapus.");
      return;
    }

    const target = products.find((p) => p.id === pendingDeleteId);
    saveProducts(products.filter((p) => p.id !== pendingDeleteId));
    pruneUnusedCategories();
    pendingDeleteId = null;
    closeAllModals();
    renderAdminFilterTabs();
    renderProductGrid();
    showToast(`✓ Produk "${target ? target.name : ""}" dihapus.`);
  });

  resetDefaultBtn.addEventListener("click", () => {
    pendingDeleteType = "reset-products";
    pendingDeleteId = "all";
    if (deleteModalTitle) deleteModalTitle.textContent = "Reset Default";
    if (deleteModalQuestion) {
      deleteModalQuestion.textContent = "Apakah Anda yakin ingin menghapus semua produk?";
    }
    deleteTargetName.textContent =
      products.length > 0
        ? `Total ${products.length} produk akan dihapus.`
        : "Daftar produk saat ini sudah kosong.";
    openModal(deleteModal);
  });

  modalBackdrop.addEventListener("click", closeAllModals);
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // =========================================================================
  // MANAJEMEN AKUN ADMIN (CRUD KE SUPABASE `dear_umai_admins`)
  // =========================================================================
  function renderAccountsTable() {
    if (!accountsTableBody) return;
    const currentUser = (sessionStorage.getItem(AUTH_USER_KEY) || "").toLowerCase();
    if (accountCountText) {
      accountCountText.textContent = `Total ${admins.length} akun admin terdaftar (password tersimpan sebagai hash SHA-256 di Supabase)`;
    }

    if (admins.length === 0) {
      accountsTableBody.innerHTML = `
        <tr><td colspan="4" style="text-align:center;padding:30px;color:#5b6078;">
          Belum ada akun admin terdaftar.
        </td></tr>
      `;
      return;
    }

    accountsTableBody.innerHTML = admins
      .map((acc, idx) => {
        const isMe = acc.username === currentUser;
        const canDelete = !isMe && admins.length > 1;
        return `
        <tr>
          <td><strong>${idx + 1}</strong></td>
          <td><strong>${acc.username}</strong></td>
          <td>
            ${
              isMe
                ? '<span class="type-chip type-chip--transfer">Sedang Login</span>'
                : '<span style="color:#5b6078;font-weight:600;">Aktif</span>'
            }
          </td>
          <td>
            <div class="table-actions">
              <button type="button" class="icon-btn icon-btn--edit" data-account-action="edit" data-username="${acc.username}" title="Ganti Password" aria-label="Ganti password ${acc.username}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              ${
                canDelete
                  ? `<button type="button" class="icon-btn icon-btn--delete" data-account-action="delete" data-username="${acc.username}" title="Hapus Akun" aria-label="Hapus akun ${acc.username}">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                    </button>`
                  : ""
              }
            </div>
          </td>
        </tr>
      `;
      })
      .join("");
  }

  function openAddAccountModal() {
    accountForm.reset();
    accountFormError.textContent = "";
    accountForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    editAccountUsername.value = "";
    fieldAccountUser.disabled = false;
    accountFormTitle.textContent = "Tambah Akun Admin";
    openModal(accountFormModal);
    setTimeout(() => fieldAccountUser.focus(), 100);
  }

  function openEditAccountModal(username) {
    accountForm.reset();
    accountFormError.textContent = "";
    accountForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    editAccountUsername.value = username;
    fieldAccountUser.value = username;
    fieldAccountUser.disabled = true;
    accountFormTitle.textContent = `Ganti Password (${username})`;
    openModal(accountFormModal);
    setTimeout(() => fieldAccountPass.focus(), 100);
  }

  function openDeleteAccountModal(username) {
    pendingDeleteType = "account";
    pendingDeleteId = username;
    if (deleteModalTitle) deleteModalTitle.textContent = "Hapus Akun Admin";
    if (deleteModalQuestion) deleteModalQuestion.textContent = "Apakah Anda yakin ingin menghapus akun admin ini?";
    deleteTargetName.textContent = `"${username}"`;
    openModal(deleteModal);
  }

  if (openAddAccountBtn) openAddAccountBtn.addEventListener("click", openAddAccountModal);

  if (accountsTableBody) {
    accountsTableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-account-action]");
      if (!btn) return;
      if (btn.dataset.accountAction === "edit") openEditAccountModal(btn.dataset.username);
      if (btn.dataset.accountAction === "delete") openDeleteAccountModal(btn.dataset.username);
    });
  }

  if (accountForm) {
    accountForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      accountFormError.textContent = "";
      accountForm.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));

      const isEdit = Boolean(editAccountUsername.value);
      const username = (isEdit ? editAccountUsername.value : fieldAccountUser.value).trim().toLowerCase();
      const pass = fieldAccountPass.value;
      const confirmPass = fieldAccountPassConfirm.value;

      if (!username || !/^[a-z0-9._-]{3,32}$/.test(username)) {
        fieldAccountUser.classList.add("is-invalid");
        accountFormError.textContent = "User ID minimal 3 karakter (huruf kecil, angka, titik, atau strip).";
        return;
      }
      if (!isEdit && admins.some((a) => a.username === username)) {
        fieldAccountUser.classList.add("is-invalid");
        accountFormError.textContent = `User ID "${username}" sudah terdaftar.`;
        return;
      }
      if (pass.length < 6) {
        fieldAccountPass.classList.add("is-invalid");
        accountFormError.textContent = "Password minimal 6 karakter.";
        return;
      }
      if (pass !== confirmPass) {
        fieldAccountPassConfirm.classList.add("is-invalid");
        accountFormError.textContent = "Konfirmasi password tidak cocok.";
        return;
      }

      try {
        admins = await window.DearUmaiDB.upsertAdmin(username, pass);
        closeAllModals();
        renderAccountsTable();
        showToast(isEdit ? `✓ Password "${username}" diperbarui!` : `✓ Akun "${username}" berhasil ditambahkan!`);
      } catch (err) {
        accountFormError.textContent = `Gagal menyimpan akun: ${err && err.message ? err.message : "Periksa Supabase"}`;
      }
    });
  }

  // Init
  renderAuthState();
  refreshAdmins();
  hydrateFromServer();
})();
