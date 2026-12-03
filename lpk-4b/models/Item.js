const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: [true, "Nama wajib diisi"],
      trim: true,
    },
    harga: {
      type: Number,
      required: [true, "Harga wajib diisi"],
      min: [0, "Harga tidak boleh negatif"],
    },
    kategori: {
      type: String,
      default: "umum",
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
