-- ============================================================================
-- DEAR UMAI — Supabase Setup Script (Jalankan di Supabase Dashboard -> SQL Editor)
-- ============================================================================

-- 1. Buat tabel JSON store untuk menyimpan produk, category, testimoni, sosmed, pembayaran & galeri
CREATE TABLE IF NOT EXISTS public.dear_umai_store (
  id TEXT PRIMARY KEY,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Aktifkan Row Level Security (RLS) dan izinkan baca/tulis dari website & CMS
ALTER TABLE public.dear_umai_store ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read dear_umai_store" ON public.dear_umai_store;
CREATE POLICY "Public read dear_umai_store"
  ON public.dear_umai_store FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public write dear_umai_store" ON public.dear_umai_store;
CREATE POLICY "Public write dear_umai_store"
  ON public.dear_umai_store FOR ALL
  USING (true)
  WITH CHECK (true);

-- 2. Buat Storage Bucket publik untuk upload foto produk, logo, QRIS & galeri
INSERT INTO storage.buckets (id, name, public)
VALUES ('dear-umai-media', 'dear-umai-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Kebijakan Storage: izinkan baca publik, upload, update, dan hapus file di bucket dear-umai-media
DROP POLICY IF EXISTS "Public read dear-umai-media" ON storage.objects;
CREATE POLICY "Public read dear-umai-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'dear-umai-media');

DROP POLICY IF EXISTS "Public upload dear-umai-media" ON storage.objects;
CREATE POLICY "Public upload dear-umai-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'dear-umai-media');

DROP POLICY IF EXISTS "Public update dear-umai-media" ON storage.objects;
CREATE POLICY "Public update dear-umai-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'dear-umai-media');

DROP POLICY IF EXISTS "Public delete dear-umai-media" ON storage.objects;
CREATE POLICY "Public delete dear-umai-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'dear-umai-media');

-- 3. Buat tabel akun admin (password disimpan dalam bentuk hash SHA-256, bukan plaintext di GitHub)
CREATE TABLE IF NOT EXISTS public.dear_umai_admins (
  username TEXT PRIMARY KEY,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.dear_umai_admins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read dear_umai_admins" ON public.dear_umai_admins;
CREATE POLICY "Public read dear_umai_admins"
  ON public.dear_umai_admins FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public write dear_umai_admins" ON public.dear_umai_admins;
CREATE POLICY "Public write dear_umai_admins"
  ON public.dear_umai_admins FOR ALL
  USING (true)
  WITH CHECK (true);

-- 4. Berikan hak akses eksplisit ke role anon & authenticated lalu reload schema cache PostgREST
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.dear_umai_store TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.dear_umai_admins TO anon, authenticated;
NOTIFY pgrst, 'reload schema';
