import type { NextConfig } from 'next';

// Semua halaman dibuat statis ke folder out/, jadi bisa ditaruh di hosting mana saja.
// Hapus baris output kalau nanti butuh fitur server (misalnya API route).
const config: NextConfig = { output: 'export' };
export default config;
