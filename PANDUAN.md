# Cara pasang Bobo Online Store
1. **Supabase**: buat project, buka SQL Editor, jalankan isi `schema.sql`.
2. **Login Google**: di Google Cloud Console buat OAuth Client ID (Web). Redirect URI = Callback URL di Supabase > Authentication > Providers > Google. Tempel Client ID & Secret di sana.
3. Isi `config.js` dengan URL dan anon key.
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
