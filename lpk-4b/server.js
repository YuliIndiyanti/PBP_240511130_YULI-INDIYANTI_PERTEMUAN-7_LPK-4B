require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();
app.use(express.json());

// Tangani JSON body yang tidak valid agar respons tetap berupa JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  next(err);
});

app.get("/", (req, res) => {
  res.json({ sukses: true, pesan: "API LPK 4B berjalan" });
});

app.use("/api/items", itemsRouter);

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI belum diatur di file .env");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  });
