# PANDUAN UPLOAD FOTO — Ryan Decoration Website

## 📁 Struktur Folder Gambar

Letakkan semua foto portofolio di folder `images/` ini.

---

## 🖼️ Daftar File Foto yang Dibutuhkan

### HERO SECTION
| Nama File | Keterangan |
|-----------|-----------|
| `hero-poster.jpg` | Gambar statis sebagai fallback jika video belum load |

### PORTOFOLIO KARTU 1 — The Grand Ballroom Elegance (Pernikahan Mewah)
| Nama File | Keterangan |
|-----------|-----------|
| `porto-1a.jpg` | Foto tampak keseluruhan / wide shot |
| `porto-1b.jpg` | Foto detail pelaminan / close-up |
| `porto-1c.jpg` | Foto area tamu / dekorasi meja |

### PORTOFOLIO KARTU 2 — Enchanted Garden Party (Outdoor)
| Nama File | Keterangan |
|-----------|-----------|
| `porto-2a.jpg` | Foto tampak keseluruhan outdoor |
| `porto-2b.jpg` | Foto detail bunga / elemen dekorasi |
| `porto-2c.jpg` | Foto area resepsi / setting meja |

### PORTOFOLIO KARTU 3 — Sweet 17 Luxe Soirée (Birthday)
| Nama File | Keterangan |
|-----------|-----------|
| `porto-3a.jpg` | Foto dekorasi ulang tahun |
| `porto-3b.jpg` | Foto detail / backdrop birthday |

### PORTOFOLIO KARTU 4 — Gala Dinner Prestige (Corporate)
| Nama File | Keterangan |
|-----------|-----------|
| `porto-4a.jpg` | Foto setup gala dinner |
| `porto-4b.jpg` | Foto detail meja / centerpiece |
| `porto-4c.jpg` | Foto backdrop / branding |

---

## 📐 Spesifikasi Foto yang Disarankan

- **Format**: JPG atau JPEG (lebih kecil, loading lebih cepat)
- **Resolusi**: Minimum 800×600 piksel, ideal 1200×900 atau lebih
- **Rasio Aspek**: Bebas — foto akan otomatis dicrop untuk fit
- **Ukuran File**: Maksimal 2MB per foto (gunakan Squoosh.app untuk kompres)
- **Orientasi**: Landscape (horizontal) lebih bagus untuk tampilan card

---

## 🎬 VIDEO HERO BACKGROUND

File video sudah ada: `hero-bg.mp4` ✅

**Jika ingin mengganti video:**
1. Ganti file `hero-bg.mp4` dengan video baru
2. Atau edit `index.html` baris: `<source src="hero-bg.mp4" type="video/mp4" />`
3. Ganti `hero-bg.mp4` dengan nama file video baru kamu

**Spesifikasi video yang disarankan:**
- Format: MP4 (H.264 codec)
- Resolusi: 1920×1080 (Full HD)
- Durasi: 15-30 detik (akan loop otomatis)
- Ukuran: Usahakan < 30MB untuk loading cepat

---

## 🏢 VENDOR SECTION

Untuk menambah foto vendor (opsional), buat file:
- `vendor-1.jpg` hingga `vendor-10.jpg` (90×90 piksel, logo/foto vendor)

Kemudian edit `index.html` bagian `.vendor-avatar` dan ganti emoji dengan:
```html
<img src="images/vendor-1.jpg" alt="Nama Vendor" />
```

---

## 💡 Tips

1. **Kompres foto** sebelum upload agar website loading cepat: https://squoosh.app
2. **Nama file** harus huruf kecil semua, tanpa spasi (gunakan - atau _)
3. Jika foto tidak ditemukan, website akan otomatis menampilkan **placeholder** berwarna hingga foto asli diupload
4. Urutan foto dalam card bisa disesuaikan dengan mengganti nama file (a = foto pertama, b = foto kedua, dst)
