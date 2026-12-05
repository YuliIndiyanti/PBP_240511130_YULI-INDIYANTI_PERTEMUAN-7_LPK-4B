# LKP 4B: Integrasi API dengan MongoDB Atlas

Project RESTful API menggunakan Express.js dan Mongoose yang terintegrasi dengan database MongoDB (MongoDB Atlas) untuk operasi CRUD persisten pada koleksi `items`.

## Struktur Project

```text
lpk-4b/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── README.md
├── models/
│   └── Item.js
├── routes/
│   └── items.js
└── Screenshots/
    ├── POST.png
    ├── GET all.png
    ├── GET by ID.png
    ├── PUT.png
    ├── DELETE.png
    └── MongoDB Atlas.png
```

## Cara Instalasi & Menjalankan

1. **Setup MongoDB Atlas**:
   - Daftar/login di [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
   - Buat cluster Free Tier (`M0`).
   - Buat database user dan password.
   - Tambahkan IP access (`0.0.0.0/0` untuk development).
   - Salin connection string (`mongodb+srv://<user>:<pass>@cluster.mongodb.net/pbp_db`).
2. **Masuk ke folder project**:
   ```bash
   cd lpk-4b
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Konfigurasi environment variable**:
   Salin `.env.example` menjadi `.env` (atau edit file `.env` yang ada), lalu isi `MONGODB_URI` dengan connection string MongoDB Atlas Anda:
   ```env
   MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/pbp_db
   PORT=3000
   ```
   > **Catatan:** File `.env` sudah dimasukkan ke `.gitignore` agar kredensial database tidak ikut ter-commit ke Git.
5. **Jalankan server**:
   - Mode development (dengan `nodemon`):
     ```bash
     npm run dev
     ```
   - Mode production:
     ```bash
     npm start
     ```
   Server akan berjalan di `http://localhost:3000` setelah koneksi MongoDB berhasil.

---

## Schema Model (`Item`)

| Field | Tipe | Aturan / Default |
| :--- | :--- | :--- |
| `nama` | `String` | Wajib diisi (`required`), `trim` |
| `harga` | `Number` | Wajib diisi (`required`), minimal `0` |
| `kategori` | `String` | Default `"umum"`, `trim` |
| `createdAt` | `Date` | Otomatis dari opsi `timestamps: true` |
| `updatedAt` | `Date` | Otomatis dari opsi `timestamps: true` |

---

## Dokumentasi API

Base URL: `http://localhost:3000`

### 1. Ambil Semua Item
- **Method**: `GET`
- **Endpoint**: `/api/items`
- **Response (`200 OK`)**:
  ```json
  {
    "sukses": true,
    "jumlah": 2,
    "data": [
      {
        "_id": "674f1c2e9a1b2c3d4e5f6789",
        "nama": "Keyboard",
        "harga": 300000,
        "kategori": "elektronik",
        "createdAt": "2026-12-03T15:00:00.000Z",
        "updatedAt": "2026-12-03T15:00:00.000Z",
        "__v": 0
      }
    ]
  }
  ```

### 2. Ambil Item Berdasarkan ID
- **Method**: `GET`
- **Endpoint**: `/api/items/:id`
- **Contoh**: `GET /api/items/674f1c2e9a1b2c3d4e5f6789`
- **Response (`200 OK`)**:
  ```json
  {
    "sukses": true,
    "data": {
      "_id": "674f1c2e9a1b2c3d4e5f6789",
      "nama": "Keyboard",
      "harga": 300000,
      "kategori": "elektronik",
      "createdAt": "2026-12-03T15:00:00.000Z",
      "updatedAt": "2026-12-03T15:00:00.000Z",
      "__v": 0
    }
  }
  ```
- **Response (`400 Bad Request`)** (jika format ID tidak valid):
  ```json
  {
    "sukses": false,
    "pesan": "ID tidak valid"
  }
  ```
- **Response (`404 Not Found`)** (jika ID valid tetapi data tidak ditemukan):
  ```json
  {
    "sukses": false,
    "pesan": "Tidak ditemukan"
  }
  ```

### 3. Tambah Item Baru
- **Method**: `POST`
- **Endpoint**: `/api/items`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "nama": "Keyboard",
    "harga": 300000,
    "kategori": "elektronik"
  }
  ```
- **Response (`201 Created`)**:
  ```json
  {
    "sukses": true,
    "data": {
      "_id": "674f1c2e9a1b2c3d4e5f6789",
      "nama": "Keyboard",
      "harga": 300000,
      "kategori": "elektronik",
      "createdAt": "2026-12-03T15:00:00.000Z",
      "updatedAt": "2026-12-03T15:00:00.000Z",
      "__v": 0
    }
  }
  ```
- **Response (`400 Bad Request`)** (jika validasi gagal, misal `nama` kosong atau `harga < 0`):
  ```json
  {
    "sukses": false,
    "pesan": "Item validation failed: nama: Nama wajib diisi"
  }
  ```

### 4. Update Item Berdasarkan ID
- **Method**: `PUT`
- **Endpoint**: `/api/items/:id`
- **Headers**: `Content-Type: application/json`
- **Contoh**: `PUT /api/items/674f1c2e9a1b2c3d4e5f6789`
- **Request Body**:
  ```json
  {
    "harga": 350000
  }
  ```
- **Response (`200 OK`)**:
  ```json
  {
    "sukses": true,
    "data": {
      "_id": "674f1c2e9a1b2c3d4e5f6789",
      "nama": "Keyboard",
      "harga": 350000,
      "kategori": "elektronik",
      "createdAt": "2026-12-03T15:00:00.000Z",
      "updatedAt": "2026-12-03T15:05:00.000Z",
      "__v": 0
    }
  }
  ```
- **Response (`400 Bad Request` / `404 Not Found`)**: Mengembalikan `400` jika ID tidak valid atau validasi gagal, dan `404` jika item tidak ditemukan.

### 5. Hapus Item Berdasarkan ID
- **Method**: `DELETE`
- **Endpoint**: `/api/items/:id`
- **Contoh**: `DELETE /api/items/674f1c2e9a1b2c3d4e5f6789`
- **Response (`200 OK`)**:
  ```json
  {
    "sukses": true,
    "pesan": "Berhasil dihapus"
  }
  ```
- **Response (`400 Bad Request` / `404 Not Found`)**: Mengembalikan `400` jika ID tidak valid dan `404` jika item tidak ditemukan.
