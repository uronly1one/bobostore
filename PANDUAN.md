# Cara pasang Bobo Online Store
1. **Supabase** (project sudah ada): buka SQL Editor, tempel seluruh isi `schema.sql`, lalu Run. Jalankan sekali saja.
2. **Login Google**: di Google Cloud Console buat OAuth Client ID (Web application). Authorized redirect URI:
   `https://jylpcddhszwputrazdjx.supabase.co/auth/v1/callback`
   Lalu tempel Client ID dan Client Secret di Supabase > Authentication > Providers > Google.
3. `config.js` sudah terisi.
4. Upload semua file ke repo **GitHub**.
5. **Cloudflare Pages**: hubungkan repo (tanpa build command, output `/`).
6. Supabase > Authentication > URL Configuration: isi Site URL dengan alamat Cloudflare.
7. **Jadi admin**: login sekali di aplikasi, lalu di SQL Editor:
   `insert into admins select id from auth.users where email='emailmu@gmail.com';`
8. **Pasang di HP**: Android (Chrome) menu > Instal aplikasi. iPhone (Safari) Bagikan > Tambahkan ke Layar Utama.

Catatan
- QRIS bersifat statis: cek uang masuk di GoPay Merchant sebelum menandai "dibayar".
- Barang kosong: geser saklar di "Kelola toko" ke Habis.
- Hapus latar memakai @imgly/background-removal (lisensi AGPL; cek syaratnya untuk pemakaian komersial).
