# FreedomFund — Situs Kebebasan Finansial

Situs statis yang bersih dan tanpa dependensi tentang kebebasan finansial: apa artinya,
sistem untuk mencapainya, dan alat interaktif untuk menghitung angkamu sendiri.

## Isi situs

- **5 pilar utama** — catat, belanja dengan sadar, lunasi utang mahal, bangun jaring pengaman, investasikan selisihnya
- **Peta jalan 7 langkah** — dari mengenali angkamu sampai mencapai angka kebebasan finansial
- **Kalkulator angka kebebasan finansial** — 25× pengeluaran tahunan, dengan perkiraan berapa lama investasi bulanan yang konsisten untuk mencapainya (bunga majemuk, bulanan)
- **Pembagi anggaran 50/30/20** — kebutuhan / keinginan / tabungan & utang untuk berapa pun penghasilan bersihmu
- **Daftar periksa kebebasan bulanan** dan FAQ (aturan 4%, utang vs. investasi, tingkat tabungan)

## Menjalankan secara lokal

Tidak perlu proses build. Buka `index.html` di browser, atau sajikan foldernya:

```bash
python3 -m http.server 8000
# lalu kunjungi http://localhost:8000
```

## Berkas

| Berkas | Fungsi |
| --- | --- |
| `index.html` | Isi dan struktur halaman |
| `styles.css` | Tampilan (responsif, tanpa framework) |
| `script.js` | Logika kalkulator dan daftar periksa |

## Lihat versi live

Situs ini diterbitkan dengan GitHub Pages dari branch `master`:
https://nadliw45.github.io/financial-freedom/

> Hanya untuk edukasi — bukan nasihat keuangan.
