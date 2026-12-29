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
├── projects.json    # Data portofolio proyek
└── tanaman.json     # Data etalase tanaman
```

## Menjalankan situs

Karena browser membatasi `fetch()` pada file JSON jika HTML dibuka langsung dengan `file://`, jalankan server statis dari folder ini:

```powershell
py -m http.server 8000
```

Buka `http://localhost:8000` di browser.

## Mengganti data contoh

Isi di `projects.json` dan `tanaman.json` saat ini **hanya data contoh**, bukan produk atau proyek aktual Lokasari. Setiap entri contoh ditandai `"contoh": true` dan ditampilkan dengan label **CONTOH DATA**. Ganti entri tersebut dengan data dan foto yang benar; hapus atau set `"contoh": false` agar label contoh hilang. Jika belum memiliki data nyata, array JSON dapat dibiarkan kosong (`[]`).

### Menambah proyek

Tambahkan objek ke dalam array `projects.json`. Contoh bentuk data (ganti semua nilai dengan data proyek sebenarnya):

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

Proyek dengan `"kategori": "Taman"` otomatis ditampilkan lebih dahulu. Simpan foto lokal di folder `images/` atau gunakan URL gambar yang Anda miliki.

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

Foto pada rancangan ini merupakan ilustrasi dari Unsplash karena foto dan PDF yang disebutkan belum tersedia di folder proyek. Ganti dengan foto usaha yang benar saat tersedia.

Form konsultasi menyertakan nama, ukuran lahan, dan lokasi pada pesan WhatsApp. Di perangkat yang mendukung Web Share API, pengunjung dapat memilih WhatsApp untuk membagikan pesan beserta foto; browser tetap meminta konfirmasi pengunjung. Jika fitur berbagi file tidak didukung, chat WhatsApp dibuka dengan teks konsultasi dan foto perlu dilampirkan manual. Tautan `wa.me` tidak dapat mengirim file secara otomatis.
