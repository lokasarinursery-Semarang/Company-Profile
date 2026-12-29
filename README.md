# Lokasari Nursery & Garden

Company profile dan etalase tanaman statis, dibuat dengan HTML, CSS, JavaScript murni, dan file JSON. Tidak memerlukan framework, backend, keranjang, atau pembayaran.

## Struktur folder

```text
Company-Profile/
├── index.html       # Beranda, layanan, proyek, konsultasi, dan kontak
├── etalase.html     # Pencarian dan filter katalog tanaman
├── styles.css       # Tampilan responsif
├── script.js        # Navigasi, formulir WhatsApp, dan portofolio
├── catalog.js       # Pencarian, filter, dan kartu tanaman
├── projects.json    # Portofolio dari company profile Lokasari
├── tanaman.json     # Data etalase tanaman
└── images/          # Foto dari company profile PDF dan foto katalog
```

## Menjalankan situs

Karena browser membatasi `fetch()` pada file JSON jika HTML dibuka langsung dengan `file://`, jalankan server statis dari folder ini:

```powershell
py -m http.server 8000
```

Buka `http://localhost:8000` di browser.

## Sinkronisasi dengan company profile

`projects.json` berisi delapan nama portofolio yang tercantum di PDF: Universitas Diponegoro, Poltekkes Kemenkes Semarang, Politeknik PU Semarang, SMK Kartini Semarang, Graha Estetika, RS Hermina Banyumanik, Hotel Serrata Banyumanik, dan Perum Mega Mention. Proyek taman diurutkan sebelum dekorasi. Foto portofolio dan foto pembibitan di `images/` diekstrak dari PDF.

Profil dan teks layanan mengikuti informasi PDF: pengalaman lebih dari 13 tahun, lahan pembibitan dan budidaya mandiri 12.800 m², kualitas tanaman, serta layanan pembuatan taman, jual beli tanaman, rental berkala, dekorasi, dan perawatan. Nama proyek dan foto digunakan sesuai portfolio dalam PDF.

PDF tidak mencantumkan jenis tanaman satu per satu, ukuran, harga, atau stok. Karena itu isi di `tanaman.json` tetap **data contoh**, ditandai `"contoh": true` dan ditampilkan dengan label **CONTOH DATA**. Jangan tampilkan sebagai data jual aktual sebelum diganti dan dikonfirmasi. Harga `null` dan stok `null` berarti belum diketahui; situs meminta pengunjung mengonfirmasinya melalui WhatsApp.

### Menambah proyek

Tambahkan objek ke dalam array `projects.json`. Contoh bentuk data untuk proyek baru:

```json
{
  "contoh": true,
  "kategori": "Taman",
  "nama": "Nama proyek (contoh)",
  "deskripsi": "Deskripsi proyek yang sudah dikonfirmasi (contoh).",
  "foto": "images/proyek-baru.webp",
  "alt": "Deskripsi foto proyek"
}
```

Proyek dengan `"kategori": "Taman"` otomatis ditampilkan lebih dahulu. Simpan foto lokal di folder `images/` atau gunakan URL gambar yang Anda miliki. Ganti judul, deskripsi, alt, dan foto dengan dokumentasi yang sudah dikonfirmasi. Ubah `"contoh"` menjadi `false` atau hapus properti itu untuk proyek aktual.

### Menambah tanaman

Tambahkan objek ke dalam array `tanaman.json`. Harga memakai angka Rupiah (misalnya `125000`) atau `null` bila belum ditentukan. Stok memakai `true` (tersedia), `false` (habis), atau `null` (belum dikonfirmasi).

```json
{
  "contoh": true,
  "nama": "Nama tanaman (contoh)",
  "kategori": "Tanaman hias",
  "harga": null,
  "stok": null,
  "foto": "images/tanaman-baru.webp",
  "alt": "Deskripsi foto tanaman",
  "ukuran": "Ukuran tanaman (contoh)",
  "cahaya": "Kebutuhan cahaya (contoh)",
  "air": "Kebutuhan air (contoh)",
  "perawatan": "Catatan perawatan (contoh)"
}
```

Semua foto harus memiliki `alt` yang menggambarkan isinya. Gunakan foto WebP yang sudah dioptimalkan untuk pemuatan lebih ringan. Pastikan kategori, harga, status stok, ukuran, dan panduan perawatan sudah dicek sebelum menghapus penanda `"contoh": true`.

## Foto dan konsultasi WhatsApp

Foto portfolio dan pembibitan berasal dari company profile PDF. File JPG digunakan langsung dari foto yang tertanam pada PDF; ganti dengan foto sumber beresolusi lebih tinggi bila tersedia.

Form konsultasi menyertakan nama, ukuran lahan, dan lokasi pada pesan WhatsApp. Di perangkat yang mendukung Web Share API, pengunjung dapat memilih WhatsApp untuk membagikan pesan beserta foto; browser tetap meminta konfirmasi pengunjung. Jika fitur berbagi file tidak didukung, chat WhatsApp dibuka dengan teks konsultasi dan foto perlu dilampirkan manual. Tautan `wa.me` tidak dapat mengirim file secara otomatis.
