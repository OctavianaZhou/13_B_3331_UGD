// Abstraksi
class PenyimpananData {
  simpan(namaFile, isi) {
    throw new Error("Method simpan() wajib diimplementasikan!");
  }
}

// Modul tingkat rendah
class SimpanLokal extends PenyimpananData {
  constructor(nama) {
    super();
    this.nama = nama;
  }
  simpan(namaFile, isi) {
    console.log(`[LOKAL] ${this.nama} menyimpan ${namaFile} -> ${isi}`);
  }
}

class SimpanCloud extends PenyimpananData {
  constructor(nama) {
    super();
    this.nama = nama;
  }
  simpan(namaFile, isi) {
    console.log(`[CLOUD] ${this.nama} menyimpan ${namaFile} -> ${isi}`);
  }
}

class FlashdiskRusak extends PenyimpananData {
  constructor(nama) {
    super();
    this.nama = nama;
  }
}

// Modul tingkat tinggi
class LayananLaporan {
  constructor(penyimpanan) {
    LayananLaporan.validasi(penyimpanan);
    this.penyimpanan = penyimpanan; // dependency injection
  }

  static validasi(penyimpanan) {
    if (!(penyimpanan instanceof PenyimpananData)) {
      throw new Error("Penyimpanan harus turunan PenyimpananData!");
    }
  }

  gantiPenyimpanan(penyimpananBaru) {
    LayananLaporan.validasi(penyimpananBaru);
    this.penyimpanan = penyimpananBaru;
    console.log(`[INFO] Penyimpanan diganti ke ${penyimpananBaru.nama}.`);
  }

  buatLaporan(npm, nilai) {
    console.log(`[LAPORAN] Nilai ${npm} = ${nilai}`);
    this.penyimpanan.simpan(`nilai_${npm}.txt`, `nilai ${nilai}`);
  }
}

// Jalankan skenario: setiap uji dibungkus try-catch
console.log("=== GRADE REPORT STORAGE SERVICE ===");
let layanan;

try {
  layanan = new LayananLaporan(new SimpanLokal("Lokal_3331"));
  layanan.buatLaporan("230711001", 85);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  layanan.gantiPenyimpanan(new SimpanCloud("Cloud_3331"));
  layanan.buatLaporan("230711002", 92);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  layanan.gantiPenyimpanan(new FlashdiskRusak("Flashdisk_3331"));
  layanan.buatLaporan("230711003", 78);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  new LayananLaporan({ simpan() {} });
} catch (error) {
  console.log("[GAGAL] " + error.message);
}