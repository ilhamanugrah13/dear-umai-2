/**
 * ==========================================================================
 * DEAR UMAI — Supabase Storage & JSON Database Client (GitHub Pages Ready)
 * ==========================================================================
 * Cara setup:
 * 1. Jalankan script SQL di file `supabase-setup.sql` pada SQL Editor Supabase.
 * 2. Isi `url` (Project URL) dan `anonKey` (Publishable / anon public key)
 *    dari Supabase Dashboard -> Project Settings -> API.
 * 3. Commit & push ke GitHub Pages!
 *
 * Jika `url` / `anonKey` belum diisi, sistem otomatis fallback ke local server
 * (`server.py`) atau `localStorage`.
 */

window.DEAR_UMAI_SUPABASE_CONFIG = {
  url: "https://poeatffljmfeqwdsbbae.supabase.co",
  anonKey: "sb_publishable_1ftTde5auQZ7CBwWsb3m2g_a55mka32",
  table: "dear_umai_store",
  bucket: "dear-umai-media",
};

window.DearUmaiDB = (() => {
  function getConfig() {
    const cfg = window.DEAR_UMAI_SUPABASE_CONFIG || {};
    const cleanUrl = (cfg.url || "")
      .trim()
      .replace(/\/+(rest|storage)\/v1\/?$/i, "")
      .replace(/\/+$/, "");
    return {
      url: cleanUrl,
      anonKey: (cfg.anonKey || "").trim(),
      table: cfg.table || "dear_umai_store",
      bucket: cfg.bucket || "dear-umai-media",
    };
  }

  function isSupabaseEnabled() {
    const cfg = getConfig();
    return Boolean(cfg.url && cfg.anonKey);
  }

  function authHeaders(extra = {}) {
    const { anonKey } = getConfig();
    const headers = {
      apikey: anonKey,
      ...extra,
    };
    // Only attach Bearer header for JWT anon keys (eyJ...); new sb_publishable_ keys authenticate via apikey header
    if (anonKey.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${anonKey}`;
    }
    return headers;
  }

  function sanitizeFilename(name) {
    const parts = (name || "image.jpg").split(".");
    const rawExt = parts.length > 1 ? parts.pop().toLowerCase() : "jpg";
    const ext = ["jpg", "jpeg", "png", "webp"].includes(rawExt) ? rawExt : "jpg";
    const stem = parts
      .join(".")
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return `${stem || "img"}-${Date.now()}.${ext}`;
  }

  // Extract relative storage object paths (e.g. "uploads/xxx.jpg") from public URLs
  function collectUsedStorageObjects(payload) {
    const { url, bucket } = getConfig();
    const prefix = `${url}/storage/v1/object/public/${bucket}/`;
    const used = new Set();

    const add = (val) => {
      const str = String(val || "").trim();
      if (str.startsWith(prefix)) {
        used.add(decodeURIComponent(str.slice(prefix.length)));
      }
    };

    if (!payload || typeof payload !== "object") return used;
    (payload.products || []).forEach((p) => add(p && p.image));
    (payload.socials || []).forEach((s) => add(s && s.logoImage));
    (payload.payments || []).forEach((p) => {
      add(p && p.logoImage);
      add(p && p.qrisImage);
    });
    (payload.gallery || []).forEach((g) => add(g && g.image));
    return used;
  }

  async function pruneUnusedSupabaseImages(payload) {
    if (!isSupabaseEnabled()) return;
    const { url, bucket } = getConfig();
    try {
      const listRes = await fetch(`${url}/storage/v1/object/list/${bucket}`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ prefix: "uploads", limit: 200 }),
      });
      if (!listRes.ok) return;
      const files = await listRes.json();
      if (!Array.isArray(files) || files.length === 0) return;

      const used = collectUsedStorageObjects(payload);
      const toDelete = files
        .filter((f) => f && f.name && !f.name.startsWith("."))
        .map((f) => `uploads/${f.name}`)
        .filter((objPath) => !used.has(objPath));

      if (toDelete.length === 0) return;

      await fetch(`${url}/storage/v1/object/${bucket}`, {
        method: "DELETE",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ prefixes: toDelete }),
      });
    } catch {
      // Non-critical cleanup failure
    }
  }

  /**
   * Load full CMS store JSON ({ products, categories, testimonials, socials, payments, gallery })
   */
  async function fetchStore() {
    if (isSupabaseEnabled()) {
      const { url, table } = getConfig();
      const res = await fetch(`${url}/rest/v1/${table}?id=eq.main&select=payload`, {
        headers: authHeaders({ Accept: "application/json" }),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Supabase fetchStore HTTP ${res.status}`);
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0 && rows[0].payload) {
        return rows[0].payload;
      }
      return null;
    }

    // Fallback to local server.py
    const res = await fetch("/api/store", { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json && json.ok ? json.data : null;
  }

  /**
   * Save full CMS store JSON to Supabase (or local server.py fallback)
   */
  async function saveStore(payload) {
    if (isSupabaseEnabled()) {
      const { url, table } = getConfig();
      const res = await fetch(`${url}/rest/v1/${table}`, {
        method: "POST",
        headers: authHeaders({
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates",
        }),
        body: JSON.stringify({
          id: "main",
          payload,
          updated_at: new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(`Supabase saveStore HTTP ${res.status}: ${errText}`);
      }
      // Clean up unused uploaded images in background
      pruneUnusedSupabaseImages(payload);
      return { ok: true, provider: "supabase" };
    }

    // Fallback to local server.py
    const res = await fetch("/api/store", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Local saveStore HTTP ${res.status}`);
    return { ok: true, provider: "local" };
  }

  /**
   * Upload image File to Supabase Storage (or local server.py fallback)
   * Returns { ok: true, filename, path } where `path` is public URL (Supabase) or assets/products/... (local)
   */
  async function uploadImage(file) {
    if (isSupabaseEnabled()) {
      const { url, bucket } = getConfig();
      const filename = sanitizeFilename(file.name);
      const objectPath = `uploads/${filename}`;

      const res = await fetch(`${url}/storage/v1/object/${bucket}/${objectPath}`, {
        method: "POST",
        headers: authHeaders({
          "Content-Type": file.type || "image/jpeg",
          "x-upsert": "true",
        }),
        body: file,
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(`Supabase upload HTTP ${res.status}: ${errText}`);
      }

      const publicUrl = `${url}/storage/v1/object/public/${bucket}/${objectPath}`;
      return { ok: true, filename, path: publicUrl, provider: "supabase" };
    }

    // Fallback to local server.py (base64 JSON upload)
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: file.name, dataUrl }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      throw new Error(json.error || "Gagal upload gambar");
    }
    return { ok: true, filename: json.filename, path: json.path, provider: "local" };
  }

  return {
    isSupabaseEnabled,
    fetchStore,
    saveStore,
    uploadImage,
  };
})();
