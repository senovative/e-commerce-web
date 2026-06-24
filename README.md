# Warung Seno

Warung Seno adalah aplikasi e-commerce **frontend-only** berbasis React. Aplikasi ini menyediakan landing page, katalog produk dengan varian dan stok, keranjang, checkout melalui transfer bank, upload bukti pembayaran, pengiriman dummy, riwayat pesanan, serta dashboard untuk mengelola produk dan pesanan.

## Fitur Utama

- Landing page responsif untuk desktop dan perangkat mobile.
- Katalog dengan pencarian, filter kategori, dan pengurutan harga.
- Detail produk, pilihan varian, ketersediaan stok, dan jumlah pembelian.
- Keranjang belanja dengan pengaturan kuantitas.
- Checkout tiga tahap: alamat, pembayaran, dan konfirmasi.
- Transfer bank BCA dan upload bukti transfer.
- Pilihan pengiriman dummy melalui JNE dan J&T.
- Riwayat pesanan beserta status dan nomor resi.
- Dashboard toko untuk tambah, edit, dan hapus produk.
- Pengelolaan status pesanan dari dashboard.
- Penyimpanan data menggunakan `localStorage` browser.

## Menu Aplikasi

### 1. Beranda

Menu **Beranda** merupakan landing page utama Warung Seno. Halaman ini berisi:

- Hero dan tombol menuju katalog.
- Keunggulan toko.
- Produk unggulan.
- Cerita singkat Warung Seno.
- Informasi pembayaran dan pengiriman.

Klik **Mulai Belanja** atau **Lihat semua** untuk membuka katalog produk.

### 2. Belanja

Menu **Belanja** menampilkan seluruh produk yang tersedia. Pengguna dapat:

- Mencari produk berdasarkan nama.
- Memfilter produk berdasarkan kategori.
- Mengurutkan produk dari harga termurah atau termahal.
- Membuka detail produk.
- Memilih varian seperti ukuran, warna, aroma, atau jenis gilingan.
- Menambahkan produk ke keranjang.

Stok setiap varian ditampilkan secara terpisah. Varian dengan stok habis tidak dapat dipilih.

### 3. Keranjang dan Checkout

Klik tombol **Keranjang** di kanan atas untuk melihat barang yang dipilih. Kuantitas dapat ditambah, dikurangi, atau barang dapat dihapus.

Proses checkout terdiri dari:

1. **Pengiriman**: isi penerima, nomor WhatsApp, alamat, kota, kode pos, dan pilih kurir.
2. **Pembayaran**: transfer ke rekening BCA dummy dan upload bukti transfer dalam format gambar atau PDF.
3. **Konfirmasi**: periksa alamat, kurir, pembayaran, dan buat pesanan.

Pilihan pengiriman dummy:

| Kurir | Estimasi | Biaya |
| --- | --- | ---: |
| JNE REG | 2-3 hari | Rp18.000 |
| J&T EZ | 2-4 hari | Rp16.000 |
| JNE YES | 1 hari | Rp30.000 |

> Karena aplikasi ini frontend-only, proses transfer, upload file, tarif, dan pelacakan pengiriman merupakan simulasi. Aplikasi hanya menyimpan nama file bukti transfer, bukan mengunggah isi file ke server.

### 4. Pesanan Saya

Menu **Pesanan Saya** menampilkan pesanan dummy dan pesanan baru yang dibuat melalui checkout. Informasi yang tersedia meliputi:

- Nomor dan tanggal pesanan.
- Produk yang dibeli.
- Total pembayaran.
- Kurir dan nomor resi.
- Status pesanan.
- Detail alamat, pembayaran, dan perjalanan pesanan.

Status yang digunakan adalah **Menunggu Verifikasi**, **Diproses**, **Dikirim**, **Selesai**, dan **Dibatalkan**.

### 5. Kelola Toko

Menu **Kelola Toko** adalah dashboard admin simulasi. Dashboard memiliki dua submenu:

- **Produk** untuk mengelola katalog.
- **Pesanan** untuk memeriksa bukti transfer dan mengubah status pesanan.

Dashboard juga menampilkan ringkasan total penjualan, jumlah pesanan, total stok, dan pesanan yang perlu diproses.

## Cara Menambah Produk

1. Buka menu **Kelola Toko**.
2. Pilih submenu **Produk**.
3. Klik tombol **Tambah produk** di kanan atas daftar produk.
4. Isi nama, kategori, harga, deskripsi, dan URL gambar produk.
5. Tentukan nama jenis varian, misalnya `Ukuran`, `Warna`, atau `Aroma`.
6. Isi nama varian dan jumlah stoknya.
7. Klik **Tambah varian** jika produk memiliki lebih dari satu pilihan.
8. Aktifkan **Produk unggulan** jika produk ingin ditampilkan di Beranda.
9. Klik **Simpan produk**.

Produk baru akan langsung muncul di katalog Belanja.

## Cara Edit dan Hapus Produk

- Untuk mengedit, buka **Kelola Toko > Produk**, lalu klik tombol berikon pensil pada baris produk.
- Untuk menghapus, klik tombol berikon tempat sampah dan konfirmasi penghapusan.

Perubahan akan langsung tersimpan di browser dan tercermin di katalog.

## Cara Mengelola Pesanan

1. Buka **Kelola Toko**.
2. Pilih submenu **Pesanan**.
3. Periksa nama file bukti transfer pada pesanan.
4. Pilih status baru melalui dropdown status.

Ketika status diubah menjadi **Dikirim**, aplikasi membuat nomor resi dummy secara otomatis. Perubahan tersebut dapat dilihat pengguna pada menu **Pesanan Saya**.

## Data Dummy

Aplikasi menyediakan enam produk awal:

1. Seno Runner Classic dengan varian ukuran sepatu.
2. Pashmina Embun dengan varian warna.
3. Kopi Lereng Seno dengan varian jenis gilingan.
4. Tote Kanvas Rona dengan varian warna.
5. Kemeja Linen Teduh dengan varian ukuran.
6. Lilin Aroma Senja dengan varian aroma.

Tersedia juga dua pesanan dummy untuk mendemonstrasikan pembayaran, bukti transfer, kurir, resi, dan status pengiriman.

## Tech Stack

| Teknologi | Kegunaan |
| --- | --- |
| React 19 | Membangun komponen dan interaksi antarmuka |
| React DOM | Merender aplikasi React ke browser |
| Vite 6 | Development server dan production build |
| JavaScript ES Modules | Logika aplikasi dan pengelolaan data |
| CSS responsif | Layout, design system, animasi, dan tampilan mobile |
| Lucide React | Ikon antarmuka |
| Local Storage | Menyimpan produk, keranjang, dan pesanan di browser |
| Google Fonts | Font DM Sans dan Playfair Display |

Tidak ada backend, database server, payment gateway, maupun API ekspedisi pada versi ini.

## Menjalankan Proyek

Pastikan Node.js dan npm telah terpasang, kemudian jalankan:

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 4178
```

Buka aplikasi melalui:

```text
http://127.0.0.1:4178/
```

## Production Build

Untuk membuat build produksi:

```bash
npm run build
```

Hasil build akan dibuat di folder `dist/`. Untuk melihat build tersebut secara lokal:

```bash
npm run preview
```

## Cara Deploy

Sebelum deploy, pastikan build lokal berhasil:

```bash
npm install
npm run build
```

Folder yang dipublikasikan adalah `dist/`. Perintah `npm run preview` hanya digunakan untuk mengecek build secara lokal dan bukan sebagai production server.

### Opsi 1: Deploy ke Vercel melalui GitHub

Cara ini direkomendasikan karena deployment berikutnya akan berjalan otomatis setiap kali perubahan dikirim ke repository.

1. Buat repository baru di GitHub.
2. Upload atau push seluruh source code proyek ke repository tersebut.
3. Masuk ke [Vercel](https://vercel.com/) menggunakan akun GitHub.
4. Klik **Add New > Project**.
5. Pilih repository Warung Seno, lalu klik **Import**.
6. Pastikan konfigurasi proyek berisi:

| Pengaturan | Nilai |
| --- | --- |
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

7. Klik **Deploy** dan tunggu proses build selesai.
8. Vercel akan memberikan URL publik dengan format seperti `https://nama-proyek.vercel.app`.

Setelah terhubung dengan GitHub, push ke branch produksi akan membuat deployment baru secara otomatis.

### Opsi 2: Deploy ke Vercel melalui Terminal

Install Vercel CLI:

```bash
npm install -g vercel
```

Jalankan dari root proyek:

```bash
vercel
```

Ikuti proses login dan konfigurasi yang muncul. Untuk membuat deployment production berikutnya, gunakan:

```bash
vercel --prod
```

Vercel akan mendeteksi proyek Vite dan menggunakan konfigurasi build yang sesuai.

### Opsi 3: Deploy ke Netlify melalui GitHub

1. Push source code proyek ke GitHub.
2. Masuk ke [Netlify](https://app.netlify.com/).
3. Pilih **Add new site > Import an existing project**.
4. Hubungkan akun GitHub dan pilih repository Warung Seno.
5. Isi konfigurasi build:

| Pengaturan | Nilai |
| --- | --- |
| Base directory | kosong |
| Build command | `npm run build` |
| Publish directory | `dist` |

6. Klik **Deploy site**.
7. Setelah selesai, Netlify akan memberikan URL publik untuk aplikasi.

### Opsi 4: Upload Folder `dist` ke Hosting Statis

Metode ini dapat digunakan pada Netlify Drop, shared hosting, atau layanan static hosting lain.

1. Jalankan `npm run build`.
2. Buka folder `dist/` yang dihasilkan.
3. Upload **isi folder `dist/`**, bukan folder source `src/`, ke direktori publik hosting seperti `public_html`.
4. Pastikan file `index.html` berada langsung di root direktori publik.
5. Buka domain hosting dan periksa seluruh gambar serta fitur aplikasi.

### Opsi 5: Deploy ke SumoPod

Platform yang digunakan pada panduan ini adalah **SumoPod** di [sumopod.com](https://sumopod.com/). SumoPod menjalankan aplikasi menggunakan container, sehingga proyek ini sudah dilengkapi dengan:

- `Dockerfile` untuk build React dan membuat image produksi.
- `nginx.conf` untuk menyajikan hasil build Vite dan menangani fallback halaman SPA.
- `.dockerignore` untuk mengecilkan konteks build container.

Alur container yang digunakan:

1. Image `node:22-alpine` menjalankan `npm ci` dan `npm run build`.
2. Hasil folder `dist/` disalin ke image `nginx:1.27-alpine`.
3. Nginx menyajikan aplikasi melalui port `80`.

#### A. Persiapkan Repository

Push proyek ke GitHub beserta file deployment:

```text
Dockerfile
nginx.conf
.dockerignore
package.json
package-lock.json
src/
index.html
```

Pastikan `Dockerfile` berada di root repository, sejajar dengan `package.json`.

#### B. Buat Aplikasi di SumoPod

1. Daftar atau login ke dashboard [SumoPod](https://sumopod.com/).
2. Pilih menu untuk membuat atau men-deploy aplikasi/container baru.
3. Pilih sumber deployment **Git Repository** atau hubungkan akun GitHub jika tersedia.
4. Pilih repository Warung Seno dan branch produksi, biasanya `main`.
5. Pilih metode build **Dockerfile**.
6. Gunakan konfigurasi berikut:

| Pengaturan | Nilai |
| --- | --- |
| Build Context | `.` atau root repository |
| Dockerfile Path | `Dockerfile` |
| Container Port | `80` |
| Protocol | HTTP |
| Health Check Path | `/` |
| Start Command | kosong, sudah tersedia pada `Dockerfile` |
| Environment Variables | tidak diperlukan |

7. Klik **Deploy**, **Create**, atau tombol serupa pada panel.
8. Tunggu tahap clone, Docker build, dan container start selesai.
9. Buka URL publik yang diberikan SumoPod.

Nama menu dapat sedikit berbeda mengikuti versi dashboard, tetapi bagian terpentingnya adalah memilih build dari `Dockerfile` dan mengekspos port `80`.

#### C. Menghubungkan Domain

1. Buka pengaturan networking atau domain aplikasi di SumoPod.
2. Tambahkan domain atau subdomain, misalnya `warungseno.domainkamu.com`.
3. Salin record DNS yang diberikan SumoPod.
4. Buka pengelola DNS domain dan buat record tersebut.
5. Tunggu propagasi DNS dan aktifkan SSL/HTTPS apabila tidak dibuat otomatis.

#### D. Update Deployment

Setelah source code diperbarui, push perubahan ke branch yang terhubung:

```bash
git add .
git commit -m "Update Warung Seno"
git push origin main
```

Jika auto-deploy diaktifkan, SumoPod akan membangun container baru secara otomatis. Jika tidak, buka aplikasi di dashboard lalu pilih **Redeploy**.

#### E. Pemeriksaan Jika Deployment Gagal

- Jika build gagal pada `npm ci`, pastikan `package-lock.json` ikut di-push.
- Jika aplikasi tidak dapat dibuka, periksa bahwa container port di SumoPod adalah `80`.
- Jika muncul halaman default Nginx, pastikan build menggunakan `Dockerfile` dari repository ini.
- Jika gambar produk tidak muncul, periksa koneksi internet container/browser karena gambar dummy menggunakan URL eksternal.
- Jika halaman menghasilkan error 404 saat direfresh, pastikan `nginx.conf` ikut ter-copy dan memiliki aturan `try_files ... /index.html`.
- Buka build log dan runtime log SumoPod untuk menemukan langkah yang gagal.

#### F. Uji Container Secara Lokal (Opsional)

Jika Docker tersedia di komputer, image yang sama dapat diuji sebelum dikirim ke SumoPod:

```bash
docker build -t warung-seno .
docker run --rm -p 8080:80 warung-seno
```

Kemudian buka:

```text
http://127.0.0.1:8080/
```

Hentikan container dengan `Ctrl+C` setelah pengujian selesai.

### Catatan Setelah Deploy

- Produk, keranjang, dan pesanan tetap tersimpan di `localStorage` masing-masing browser.
- Data yang ditambahkan oleh satu pengguna tidak otomatis terlihat oleh pengguna lain.
- Menghapus data browser akan mengembalikan aplikasi ke data dummy awal.
- Untuk penggunaan nyata yang dapat diakses banyak pengguna, aplikasi membutuhkan backend, database, penyimpanan file, autentikasi admin, payment gateway, dan API ekspedisi.
- Gambar dummy berasal dari URL eksternal. Untuk deployment yang lebih stabil, pindahkan gambar ke folder lokal `public/` atau layanan penyimpanan gambar.

Panduan ini mengikuti dokumentasi resmi [Vite Static Deployment](https://vite.dev/guide/static-deploy.html) dan [Vite on Vercel](https://vercel.com/docs/frameworks/vite).

## Struktur Proyek

```text
project-ecommerce-uas/
├── .dockerignore
├── Dockerfile
├── index.html
├── nginx.conf
├── package.json
├── package-lock.json
├── README.md
├── public/
│   └── products/     # Aset gambar produk lokal
└── src/
    ├── App.jsx       # Data dummy, komponen, dan seluruh logika aplikasi
    ├── main.jsx      # Entry point React
    └── styles.css    # Styling dan layout responsif
```

## Penyimpanan Data

Data disimpan pada `localStorage` menggunakan key berikut:

- `warung-seno-products`
- `warung-seno-orders`
- `warung-seno-cart`

Data bertahan setelah halaman direfresh selama penyimpanan browser tidak dibersihkan. Untuk mengembalikan data dummy awal, hapus ketiga key tersebut melalui Developer Tools browser, kemudian refresh halaman.

## Catatan

- Gambar produk awal dimuat melalui URL eksternal sehingga memerlukan koneksi internet.
- Nomor rekening, bukti transfer, ongkir, resi, dan pengiriman hanya untuk kebutuhan demonstrasi.
- Aplikasi tidak memiliki autentikasi admin karena ruang lingkup proyek adalah frontend-only.
