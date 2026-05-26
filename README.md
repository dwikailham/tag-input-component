# React & TypeScript Tag Input Component

Proyek ini adalah implementasi dari komponen **Tag Input** premium yang dibangun menggunakan **React (Functional Components & Hooks)** dan **TypeScript**. Dilengkapi dengan validasi duplikasi, pencegahan string kosong, pembatasan jumlah tag maksimal, serta desain visual modern yang responsif (termasuk dukungan tema gelap otomatis).

---

## 🚀 Fitur Utama

1. **Strict Tag Validation**:
   - Mencegah input kosong atau hanya berisi spasi.
   - Deteksi tag ganda secara cerdas (mendukung pengecekan *case-sensitive* maupun *case-insensitive*).
2. **Interactive States & Styling**:
   - Transisi fokus dengan bayangan neon yang halus (*glowing border*).
   - Efek hover interaktif (+5% scale) dan rotasi (+90deg) pada tombol hapus `x`.
   - Animasi transisi masuk (*slide-in & scale-up*) saat tag baru ditambahkan.
3. **Responsive Dark Mode**:
   - Latar belakang input dan tag otomatis menyesuaikan preferensi tema perangkat (Light/Dark scheme) untuk memastikan tingkat kontras dan keterbacaan yang sempurna.
4. **Interactive Dashboard Showcase**:
   - Panel konfigurasi dinamis untuk menguji batasan jumlah tag secara langsung.
   - Pemuatan cepat set tag bawaan (*Presets*).
   - Penampil keluaran JSON langsung (*Live State Mirror*).

---

## 📂 Struktur Proyek

Berikut adalah pohon direktori utama dari komponen dan demonstrasi proyek:

```text
togi/
├── src/
│   ├── components/
│   │   ├── TagInput.tsx   # Logika inti komponen Tag Input (Props, Hooks & State)
│   │   └── TagInput.css   # Styling komponen, transisi hover, & kontras Dark Mode
│   ├── App.tsx            # Dashboard interaktif, panel kontrol props & JSON mirror
│   ├── App.css            # Layout halaman showcase, background blur blob, & card styling
│   ├── index.css          # Reset stylesheet global untuk browser
│   └── main.tsx           # Entry point utama aplikasi React
├── package.json
└── tsconfig.json          # Konfigurasi TypeScript tingkat tinggi
```

---

## 📋 Spesifikasi Props API (`TagInputProps`)

Komponen `TagInput` sepenuhnya ter-tipe menggunakan TypeScript. Berikut adalah detail properti yang didukung:

| Nama Prop | Tipe Data | Wajib | Default | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| `tags` | `string[]` | **Ya** | - | Daftar array dari tag aktif yang akan dirender. |
| `onChange` | `(tags: string[]) => void` | **Ya** | - | Callback event yang dipicu saat tag ditambahkan atau dihapus. |
| `placeholder` | `string` | Tidak | `'Add a tag...'` | Teks panduan awal saat input dalam keadaan kosong. |
| `maxTags` | `number` | Tidak | `undefined` | Batasan jumlah maksimal tag yang diizinkan untuk diinput. |
| `caseSensitive` | `boolean` | Tidak | `false` | Jika `true`, pencarian duplikasi bersifat sensitif huruf besar/kecil (misal: "Vite" & "vite" diperbolehkan). |

---

## ⚙️ Cara Menjalankan Secara Lokal

Ikuti langkah-langkah mudah berikut untuk menjalankan proyek di komputer Anda:

### 1. Instalasi Dependensi
Jalankan perintah berikut pada direktori proyek untuk menginstal semua package pendukung:
```bash
npm install
```

### 2. Jalankan Mode Pengembangan
Mulai local dev server dengan perintah:
```bash
npm run dev
```
Setelah server berjalan, Anda dapat membuka aplikasi pada browser di alamat:
🔗 **[http://localhost:5173/](http://localhost:5173/)**

### 3. Build untuk Produksi
Untuk memastikan tipe TypeScript aman dan menguji bundel produksi, jalankan:
```bash
npm run build
```
Hasil kompilasi produksi yang optimal akan berada di folder `/dist`.
