// Penyimpanan data produk, transaksi, keranjang, dan pesan dengan localStorage

const DB_KEY_PRODUK = "ariska_db_produk_v1";
const DB_KEY_TRANSAKSI = "ariska_db_transaksi_v1";
const DB_KEY_KERANJANG = "ariska_db_keranjang_v1";
const DB_KEY_SHEET_URL = "ariska_sheet_url_v1";
const DB_KEY_PRODUK_GAMBAR_IMPORTED = "ariska_produk_gambar_import_v5";


const DEFAULT_SHEET_URL = "https://script.google.com/macros/s/AKfycbwVwkL08e3oaF_CYFN5Dj-zhY-A7ZKroaThBNQ-03FXIP-5752EGTvFrd9lYLW-QtsZag/exec";

const PRODUK_AWAL = [
  {
    id: 1,
    kode: "ARS-001",
    nama: "Ariska Terracotta Midi Dress",
    kategori: "Dress",
    hargaBeli: 165000,
    hargaJual: 245000,
    stok: 14,
    gambar: "images/Inner dres.jpg",
    deskripsi: "Midi dress berbahan katun linen adem dengan aksen sabuk emas elegan."
  },
  {
    id: 2,
    kode: "ARS-002",
    nama: "Sage Linen Oversized Shirt",
    kategori: "Atasan",
    hargaBeli: 110000,
    hargaJual: 175000,
    stok: 20,
    gambar: "images/kemeja putih.jpeg",
    deskripsi: "Kemeja linen santai warna sage green, nyaman dipakai harian maupun kuliah."
  },
  {
    id: 3,
    kode: "ARS-003",
    nama: "Midnight Classic Blazer",
    kategori: "Outerwear",
    hargaBeli: 225000,
    hargaJual: 340000,
    stok: 9,
    gambar: "images/denim jaket.jpg",
    deskripsi: "Blazer formal modern dengan potongan rapi dan kancing aksen gold."
  },
  {
    id: 4,
    kode: "ARS-004",
    nama: "Rosewood Ruffle Tunik",
    kategori: "Atasan",
    hargaBeli: 120000,
    hargaJual: 189000,
    stok: 16,
    gambar: "images/batik cewek.jpeg",
    deskripsi: "Tunik flowy lembut dengan detail kerah manis, cocok untuk acara semi-formal."
  },
  {
    id: 5,
    kode: "ARS-005",
    nama: "Denim Blue Highwaist Kulot",
    kategori: "Bawahan",
    hargaBeli: 130000,
    hargaJual: 195000,
    stok: 12,
    gambar: "images/celana bawah.avif",
    deskripsi: "Celana kulot highwaist potongan lebar yang memberi siluet jenjang."
  },
  {
    id: 6,
    kode: "ARS-006",
    nama: "Caramel Knit Cardigan",
    kategori: "Outerwear",
    hargaBeli: 115000,
    hargaJual: 179000,
    stok: 11,
    gambar: "images/produk-default.svg",
    deskripsi: "Cardigan rajut halus warna karamel hangat untuk padu padan kasual."
  }
];

const PRODUK_DARI_GAMBAR = [
  { nama: "Kemeja Pria Formal", kategori: "Atasan", hargaBeli: 85000, hargaJual: 139000, stok: 12, gambar: "images/kemeja cowok.jpg", deskripsi: "Kemeja pria lengan panjang untuk tampilan rapi dan kasual." },
  { nama: "Jaket Varsity Krem", kategori: "Outerwear", hargaBeli: 125000, hargaJual: 199000, stok: 8, gambar: "images/jaket6.jpg", deskripsi: "Jaket varsity dua warna dengan gaya kasual." },
  { nama: "Jaket Bomber Abu-Abu", kategori: "Outerwear", hargaBeli: 95000, hargaJual: 159000, stok: 8, gambar: "images/jaket.jpg", deskripsi: "Jaket bomber abu-abu yang nyaman untuk aktivitas harian." },
  { nama: "Jaket Bomber Navy", kategori: "Outerwear", hargaBeli: 100000, hargaJual: 169000, stok: 8, gambar: "images/jaket2.webp", deskripsi: "Jaket bomber navy dengan tampilan kasual modern." },
  { nama: "Jaket Sporty Navy", kategori: "Outerwear", hargaBeli: 105000, hargaJual: 175000, stok: 7, gambar: "images/jaket3.webp", deskripsi: "Jaket sporty navy untuk gaya santai sehari-hari." },
  { nama: "Jaket Kasual Modern", kategori: "Outerwear", hargaBeli: 110000, hargaJual: 179000, stok: 7, gambar: "images/jaket4.avif", deskripsi: "Jaket kasual dengan potongan simpel dan mudah dipadukan." },
  { nama: "Jaket Streetwear", kategori: "Outerwear", hargaBeli: 115000, hargaJual: 189000, stok: 7, gambar: "images/jaket5.avif", deskripsi: "Jaket streetwear untuk melengkapi koleksi kasual." },
  { nama: "Jaket Varsity Maroon", kategori: "Outerwear", hargaBeli: 120000, hargaJual: 199000, stok: 6, gambar: "images/jaket7.webp", deskripsi: "Jaket varsity maroon dengan lengan kontras." },
  { nama: "Jaket Windbreaker Sage", kategori: "Outerwear", hargaBeli: 125000, hargaJual: 209000, stok: 6, gambar: "images/jaket8.avif", deskripsi: "Jaket windbreaker warna sage dengan tudung praktis." },
  { nama: "Hoodie Wanita Dusty Pink", kategori: "Outerwear", hargaBeli: 90000, hargaJual: 149000, stok: 8, gambar: "images/jaket cewek.jpg", deskripsi: "Hoodie wanita dusty pink untuk gaya santai." },
  { nama: "Jaket Wanita Peach", kategori: "Outerwear", hargaBeli: 95000, hargaJual: 159000, stok: 8, gambar: "images/jaket cewek2.webp", deskripsi: "Jaket wanita warna peach dengan tudung dan ritsleting." },
  { nama: "Jaket Wanita Mint", kategori: "Outerwear", hargaBeli: 100000, hargaJual: 169000, stok: 8, gambar: "images/jaket cewek3.webp", deskripsi: "Jaket wanita warna mint dengan tampilan kasual." },
  { nama: "Jaket Wanita Mustard", kategori: "Outerwear", hargaBeli: 105000, hargaJual: 179000, stok: 7, gambar: "images/jaket cewek4.webp", deskripsi: "Jaket wanita warna mustard untuk gaya cerah." },
  { nama: "Jaket Wanita Olive", kategori: "Outerwear", hargaBeli: 110000, hargaJual: 189000, stok: 7, gambar: "images/jaket cewek5.webp", deskripsi: "Jaket wanita warna olive yang mudah dipadukan." },
  { nama: "Celana Jeans Classic", kategori: "Bawahan", hargaBeli: 80000, hargaJual: 139000, stok: 10, gambar: "images/celana jeans.avif", deskripsi: "Celana jeans kasual yang cocok dipadukan dengan berbagai atasan." },
  { nama: "Celana Jeans Straight", kategori: "Bawahan", hargaBeli: 85000, hargaJual: 149000, stok: 8, gambar: "images/celana jeans2.jpeg", deskripsi: "Celana jeans potongan lurus untuk gaya sehari-hari." },
  { nama: "Celana Formal Hitam", kategori: "Bawahan", hargaBeli: 90000, hargaJual: 159000, stok: 8, gambar: "images/celana formal.webp", deskripsi: "Celana formal hitam dengan tampilan rapi." },
  { nama: "Celana Formal Slim", kategori: "Bawahan", hargaBeli: 95000, hargaJual: 169000, stok: 8, gambar: "images/celana formal2.webp", deskripsi: "Celana formal untuk penampilan lebih rapi." },
  { nama: "Celana Cargo Olive", kategori: "Bawahan", hargaBeli: 75000, hargaJual: 129000, stok: 9, gambar: "images/celana cargo.jpg", deskripsi: "Celana cargo olive dengan kantong fungsional." },
  { nama: "Celana Cargo Utility", kategori: "Bawahan", hargaBeli: 80000, hargaJual: 139000, stok: 8, gambar: "images/celana cargo2.webp", deskripsi: "Celana cargo kasual untuk aktivitas sehari-hari." },
  { nama: "Kaos Hitam Basic", kategori: "Atasan", hargaBeli: 45000, hargaJual: 79000, stok: 15, gambar: "images/baju hitam.jpeg", deskripsi: "Kaos hitam basic yang mudah dipadukan." },
  { nama: "Overshirt Pria Abu-Abu", kategori: "Atasan", hargaBeli: 70000, hargaJual: 119000, stok: 10, gambar: "images/baju cowok2.jpg", deskripsi: "Overshirt pria abu-abu untuk tampilan kasual rapi." },
  { nama: "Kemeja Pria Hitam", kategori: "Atasan", hargaBeli: 60000, hargaJual: 99000, stok: 12, gambar: "images/baju cowok3.webp", deskripsi: "Kemeja pria hitam untuk gaya kasual." },
  { nama: "Kaos Pria Graphic", kategori: "Atasan", hargaBeli: 50000, hargaJual: 89000, stok: 14, gambar: "images/baju cowok4.avif", deskripsi: "Kaos pria dengan detail grafis yang simpel." },
  { nama: "Dress Putih Minimalis", kategori: "Dress", hargaBeli: 125000, hargaJual: 219000, stok: 8, gambar: "images/dress.avif", deskripsi: "Dress putih dengan desain sederhana dan anggun." },
  { nama: "Maxi Dress Navy", kategori: "Dress", hargaBeli: 120000, hargaJual: 209000, stok: 8, gambar: "images/dress2.jpg", deskripsi: "Maxi dress navy tanpa lengan untuk tampilan elegan." },
  { nama: "Dress Denim Biru", kategori: "Dress", hargaBeli: 110000, hargaJual: 189000, stok: 9, gambar: "images/dress3.avif", deskripsi: "Dress biru bergaya kasual untuk berbagai aktivitas." },
  { nama: "Dress Motif Cokelat", kategori: "Dress", hargaBeli: 130000, hargaJual: 229000, stok: 7, gambar: "images/dress4.webp", deskripsi: "Dress panjang bermotif dengan nuansa warna hangat." },
  { nama: "Dress Pink Anggun", kategori: "Dress", hargaBeli: 125000, hargaJual: 219000, stok: 8, gambar: "images/dress5.webp", deskripsi: "Dress pink panjang dengan tampilan lembut dan feminin." },
  { nama: "Kaos Graphic Urban", kategori: "Atasan", hargaBeli: 55000, hargaJual: 99000, stok: 12, gambar: "images/kaos cowok.webp", deskripsi: "Kaos pria dengan grafis urban untuk gaya kasual." },
  { nama: "Kaos Graphic Biru", kategori: "Atasan", hargaBeli: 55000, hargaJual: 99000, stok: 12, gambar: "images/kaos cowok2.webp", deskripsi: "Kaos graphic warna biru yang nyaman untuk sehari-hari." },
  { nama: "Kaos Oversize Olive", kategori: "Atasan", hargaBeli: 60000, hargaJual: 109000, stok: 10, gambar: "images/kaos cowok3.webp", deskripsi: "Kaos oversize warna olive dengan gaya simpel." },
  { nama: "Kaos Hitam Logo", kategori: "Atasan", hargaBeli: 45000, hargaJual: 79000, stok: 14, gambar: "images/kaos cowok4.webp", deskripsi: "Kaos hitam pria dengan detail logo kecil." },
  { nama: "Kaos Hitam Kontras", kategori: "Atasan", hargaBeli: 50000, hargaJual: 89000, stok: 12, gambar: "images/kaos cowok5.webp", deskripsi: "Kaos hitam dengan aksen kerah dan lengan kontras." },
  { nama: "Kaos Oversize Pink", kategori: "Atasan", hargaBeli: 65000, hargaJual: 119000, stok: 10, gambar: "images/kaos cewek.jpg", deskripsi: "Kaos oversize warna pink dengan potongan santai." },
  { nama: "Kaos Graphic Wanita", kategori: "Atasan", hargaBeli: 70000, hargaJual: 129000, stok: 8, gambar: "images/kaos cewek2.webp", deskripsi: "Kaos wanita putih dengan grafis untuk gaya kasual." }
];


const TRANSAKSI_AWAL = [
  {
    id: 101,
    kodeTransaksi: "TRX-IN-001",
    tanggal: "2026-12-01",
    jenis: "masuk",
    produkId: 1,
    namaProduk: "Ariska Terracotta Midi Dress",
    jumlah: 20,
    hargaSatuan: 165000,
    biayaTambahan: 75000,
    totalBiaya: 3375000,
    pihak: "Konveksi Nusantara Bandung",
    keterangan: "Stok awal pembukaan toko + ongkir kargo supplier"
  },
  {
    id: 102,
    kodeTransaksi: "TRX-IN-002",
    tanggal: "2026-12-02",
    jenis: "masuk",
    produkId: 2,
    namaProduk: "Sage Linen Oversized Shirt",
    jumlah: 25,
    hargaSatuan: 110000,
    biayaTambahan: 50000,
    totalBiaya: 2800000,
    pihak: "Grosir Tekstil Solo",
    keterangan: "Restock kemeja linen + biaya ekspedisi"
  },
  {
    id: 103,
    kodeTransaksi: "TRX-OUT-001",
    tanggal: "2026-12-04",
    jenis: "keluar",
    produkId: 1,
    namaProduk: "Ariska Terracotta Midi Dress",
    jumlah: 6,
    hargaSatuan: 245000,
    biayaTambahan: 25000,
    totalBiaya: 1495000,
    pihak: "Pelanggan - Nabila Putri",
    keterangan: "Penjualan online + biaya packing & ongkir"
  },
  {
    id: 104,
    kodeTransaksi: "TRX-OUT-002",
    tanggal: "2026-12-05",
    jenis: "keluar",
    produkId: 2,
    namaProduk: "Sage Linen Oversized Shirt",
    jumlah: 5,
    hargaSatuan: 175000,
    biayaTambahan: 18000,
    totalBiaya: 893000,
    pihak: "Pelanggan - Rizky Pratama",
    keterangan: "Penjualan butik + biaya layanan transaksi"
  }
];


function initDatabase() {
  if (!localStorage.getItem(DB_KEY_PRODUK)) {
    localStorage.setItem(DB_KEY_PRODUK, JSON.stringify(PRODUK_AWAL));
  }
  if (!localStorage.getItem(DB_KEY_TRANSAKSI)) {
    localStorage.setItem(DB_KEY_TRANSAKSI, JSON.stringify(TRANSAKSI_AWAL));
  }
  if (!localStorage.getItem(DB_KEY_KERANJANG)) {
    localStorage.setItem(DB_KEY_KERANJANG, JSON.stringify([]));
  }

  const produkTersimpan = JSON.parse(localStorage.getItem(DB_KEY_PRODUK)) || [];
  let gambarPerluDiperbarui = false;
  for (let i = 0; i < produkTersimpan.length; i++) {
    if (/^images\/produk-\d+\.svg$/i.test(String(produkTersimpan[i].gambar || ""))) {
      const produkAwal = PRODUK_AWAL.find(function (item) {
        return Number(item.id) === Number(produkTersimpan[i].id) ||
          item.kode === produkTersimpan[i].kode;
      });
      produkTersimpan[i].gambar = produkAwal ? produkAwal.gambar : "images/produk-default.svg";
      gambarPerluDiperbarui = true;
    }
  }
  if (gambarPerluDiperbarui) {
    localStorage.setItem(DB_KEY_PRODUK, JSON.stringify(produkTersimpan));
  }

  if (localStorage.getItem(DB_KEY_PRODUK_GAMBAR_IMPORTED) !== "true") {
    let produkBerubah = false;
    let transaksiBerubah = false;
    let idBerikutnya = produkTersimpan.reduce(function (maksimum, produk) {
      return Math.max(maksimum, Number(produk.id) || 0);
    }, 0) + 1;
    const transaksiTersimpan = JSON.parse(localStorage.getItem(DB_KEY_TRANSAKSI)) || [];
    let nomorTransaksiMasuk = transaksiTersimpan.reduce(function (maksimum, transaksi) {
      const cocok = /^TRX-IN-(\d+)$/i.exec(String(transaksi.kodeTransaksi || ""));
      return cocok ? Math.max(maksimum, Number(cocok[1])) : maksimum;
    }, 0);

    for (let i = 0; i < PRODUK_DARI_GAMBAR.length; i++) {
      const dataGambar = PRODUK_DARI_GAMBAR[i];
      const sudahAda = produkTersimpan.find(function (produk) {
        return String(produk.gambar || "") === dataGambar.gambar;
      });
      let produkBaru;
      let perluTransaksiStokAwal = false;
      if (sudahAda) {
        const produkDariImportSebelumnya =
          String(sudahAda.deskripsi || "").startsWith("Foto produk ditambahkan dari folder images.");
        const perubahanNama = sudahAda.nama !== dataGambar.nama ||
          sudahAda.kategori !== dataGambar.kategori ||
          sudahAda.deskripsi !== dataGambar.deskripsi;
        if (produkDariImportSebelumnya) {
          Object.assign(sudahAda, dataGambar);
          perluTransaksiStokAwal = true;
        } else {
          sudahAda.nama = dataGambar.nama;
          sudahAda.kategori = dataGambar.kategori;
          sudahAda.deskripsi = dataGambar.deskripsi;
          if (Number(sudahAda.hargaBeli) <= 0) sudahAda.hargaBeli = dataGambar.hargaBeli;
          if (Number(sudahAda.hargaJual) <= 0) sudahAda.hargaJual = dataGambar.hargaJual;
        }
        produkBaru = sudahAda;
        if (perubahanNama || produkDariImportSebelumnya) produkBerubah = true;
      } else {
        let kode = "ARS-" + String(idBerikutnya).padStart(3, "0");
        while (produkTersimpan.some(function (produk) {
          return Number(produk.id) === idBerikutnya ||
            String(produk.kode || "").toLowerCase() === kode.toLowerCase();
        })) {
          idBerikutnya++;
          kode = "ARS-" + String(idBerikutnya).padStart(3, "0");
        }

        produkBaru = Object.assign({
          id: idBerikutnya,
          kode: kode
        }, dataGambar);
        produkTersimpan.push(produkBaru);
        idBerikutnya++;
        produkBerubah = true;
        perluTransaksiStokAwal = true;
      }

      for (let j = 0; j < transaksiTersimpan.length; j++) {
        if (Number(transaksiTersimpan[j].produkId) === Number(produkBaru.id)) {
          transaksiTersimpan[j].namaProduk = produkBaru.nama;
        }
      }

      const sudahAdaTransaksiStokAwal = transaksiTersimpan.some(function (transaksi) {
        return Number(transaksi.produkId) === Number(produkBaru.id) &&
          String(transaksi.keterangan || "").includes("Stok awal contoh produk katalog");
      });
      if (perluTransaksiStokAwal && !sudahAdaTransaksiStokAwal) {
        nomorTransaksiMasuk++;
        const kodeTransaksi = "TRX-IN-" + String(nomorTransaksiMasuk).padStart(3, "0");
        transaksiTersimpan.unshift({
          id: Date.now() + i,
          kodeTransaksi: kodeTransaksi,
          tanggal: new Date().toISOString().slice(0, 10),
          jenis: "masuk",
          produkId: produkBaru.id,
          namaProduk: produkBaru.nama,
          jumlah: produkBaru.stok,
          hargaSatuan: produkBaru.hargaBeli,
          biayaTambahan: 0,
          totalBiaya: produkBaru.stok * produkBaru.hargaBeli,
          pihak: "Persediaan Awal (Data Demo)",
          keterangan: "Stok awal contoh produk katalog (" + produkBaru.kode + ")"
        });
        transaksiBerubah = true;
      }
    }

    if (produkBerubah) {
      localStorage.setItem(DB_KEY_PRODUK, JSON.stringify(produkTersimpan));
    }
    if (transaksiBerubah) {
      localStorage.setItem(DB_KEY_TRANSAKSI, JSON.stringify(transaksiTersimpan));
    }
    localStorage.setItem(DB_KEY_PRODUK_GAMBAR_IMPORTED, "true");
  }
}

function getProdukList() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEY_PRODUK)) || [];
}

function saveProdukList(list) {
  localStorage.setItem(DB_KEY_PRODUK, JSON.stringify(list));
}

function getTransaksiList() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEY_TRANSAKSI)) || [];
}

function saveTransaksiList(list) {
  localStorage.setItem(DB_KEY_TRANSAKSI, JSON.stringify(list));
}

function getKeranjang() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEY_KERANJANG)) || [];
}

function saveKeranjang(cart) {
  localStorage.setItem(DB_KEY_KERANJANG, JSON.stringify(cart));
}

function getSheetUrl() {
  const tersimpan = localStorage.getItem(DB_KEY_SHEET_URL);
  if (tersimpan && tersimpan.trim() !== "") {
    return tersimpan.trim();
  }
  return DEFAULT_SHEET_URL.trim();
}

function saveSheetUrl(url) {
  localStorage.setItem(DB_KEY_SHEET_URL, (url || "").trim());
}

async function kirimKeGoogleSheets(aksi, data) {
  const url = getSheetUrl();
  if (!url) return { skipped: true };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ aksi: aksi, data: data })
    });
    const text = await res.text();
    try {
      const hasil = JSON.parse(text);
      if (!res.ok) {
        return { sukses: false, error: "Permintaan gagal dengan status " + res.status + "." };
      }
      return hasil;
    } catch (e) {
      return { sukses: false, error: "Respons Google Sheets tidak dapat dibaca." };
    }
  } catch (err) {
    return { sukses: false, error: err.message };
  }
}

async function ambilSemuaDariGoogleSheets() {
  const url = getSheetUrl();
  if (!url) {
    return { sukses: false, pesan: "Link Web App Google Sheets belum diisi." };
  }

  try {
    const separator = url.includes("?") ? "&" : "?";
    const res = await fetch(url + separator + "aksi=getAll");
    const json = await res.json();

    if (json && json.sukses) {
      if (Array.isArray(json.produk) && json.produk.length > 0) {

        const lokal = getProdukList();
        const hasilProduk = json.produk.map(function (p) {
          const cocok = lokal.find(function (l) { return l.id === Number(p.id) || l.kode === p.kode; });
          return {
            id: Number(p.id),
            kode: p.kode,
            nama: p.nama,
            kategori: p.kategori,
            hargaBeli: Number(p.hargaBeli),
            hargaJual: Number(p.hargaJual),
            stok: Number(p.stok),
            gambar: (cocok && cocok.gambar) ? cocok.gambar : "images/produk-default.svg",
            deskripsi: p.deskripsi || ""
          };
        });
        saveProdukList(hasilProduk);
      }

      if (Array.isArray(json.transaksi)) {
        const hasilTrx = json.transaksi.map(function (t) {
          return {
            id: Number(t.id),
            kodeTransaksi: t.kodeTransaksi,
            tanggal: String(t.tanggal).slice(0, 10),
            jenis: t.jenis,
            produkId: Number(t.produkId),
            namaProduk: t.namaProduk,
            jumlah: Number(t.jumlah),
            hargaSatuan: Number(t.hargaSatuan),
            biayaTambahan: Number(t.biayaTambahan) || 0,
            totalBiaya: Number(t.totalBiaya),
            pihak: t.pihak,
            keterangan: t.keterangan || "-"
          };
        });
        saveTransaksiList(hasilTrx.reverse());
      }

      return { sukses: true };
    }
    return { sukses: false, pesan: (json && json.pesan) || "Gagal membaca data dari Google Sheets." };
  } catch (err) {
    return { sukses: false, pesan: "Gagal terhubung ke Google Sheets: " + err.message };
  }
}

function cariProdukById(produkId) {
  const daftarProduk = getProdukList();
  for (let i = 0; i < daftarProduk.length; i++) {
    if (daftarProduk[i].id === Number(produkId)) {
      return daftarProduk[i];
    }
  }
  return null;
}


function catatTransaksiBarang(payload) {
  const daftarProduk = getProdukList();
  const daftarTransaksi = getTransaksiList();

  let indexProduk = -1;
  for (let i = 0; i < daftarProduk.length; i++) {
    if (daftarProduk[i].id === Number(payload.produkId)) {
      indexProduk = i;
      break;
    }
  }

  if (indexProduk === -1) {
    return { sukses: false, pesan: "Produk tidak ditemukan di database." };
  }

  const produk = daftarProduk[indexProduk];
  const jumlah = Number(payload.jumlah);
  const hargaSatuan = Number(payload.hargaSatuan);
  const biayaTambahan = Number(payload.biayaTambahan) || 0;

  // Cek jenis transaksi masuk atau keluar
  if (payload.jenis === "keluar") {
    if (produk.stok < jumlah) {
      return {
        sukses: false,
        pesan: "Stok " + produk.nama + " tidak mencukupi (tersisa " + produk.stok + " pcs)."
      };
    }
    produk.stok = produk.stok - jumlah;
  } else if (payload.jenis === "masuk") {
    produk.stok = produk.stok + jumlah;
  } else {
    return { sukses: false, pesan: "Jenis transaksi tidak valid." };
  }

  const totalBiaya = (jumlah * hargaSatuan) + biayaTambahan;
  const prefix = payload.jenis === "masuk" ? "TRX-IN-" : "TRX-OUT-";
  const nomorUrut = String(daftarTransaksi.length + 1).padStart(3, "0");

  const transaksiBaru = {
    id: Date.now() + Math.floor(Math.random() * 100),
    kodeTransaksi: prefix + nomorUrut,
    tanggal: payload.tanggal || new Date().toISOString().slice(0, 10),
    jenis: payload.jenis,
    produkId: produk.id,
    namaProduk: produk.nama,
    jumlah: jumlah,
    hargaSatuan: hargaSatuan,
    biayaTambahan: biayaTambahan,
    totalBiaya: totalBiaya,
    pihak: payload.pihak,
    keterangan: payload.keterangan || "-"
  };

  daftarProduk[indexProduk] = produk;
  daftarTransaksi.unshift(transaksiBaru);

  saveProdukList(daftarProduk);
  saveTransaksiList(daftarTransaksi);

  kirimKeGoogleSheets("catatTransaksi", {
    transaksi: transaksiBaru,
    produk: produk
  });

  return { sukses: true, data: transaksiBaru, produk: produk };
}

function tambahProdukKeDB(dataBaru) {
  const daftarProduk = getProdukList();
  const idBaru = daftarProduk.length > 0 ? Math.max(...daftarProduk.map(p => p.id)) + 1 : 1;
  const kodeBaru = "ARS-" + String(idBaru).padStart(3, "0");

  const produkBaru = {
    id: idBaru,
    kode: kodeBaru,
    nama: dataBaru.nama,
    kategori: dataBaru.kategori,
    hargaBeli: Number(dataBaru.hargaBeli),
    hargaJual: Number(dataBaru.hargaJual),
    stok: Number(dataBaru.stok),
    gambar: dataBaru.gambar || "images/produk-default.svg",
    deskripsi: dataBaru.deskripsi || "Koleksi terbaru ARISKA Fashion Store."
  };

  daftarProduk.push(produkBaru);
  saveProdukList(daftarProduk);

 
  let trxAwal = null;
  if (produkBaru.stok > 0) {
    const daftarTransaksi = getTransaksiList();
    trxAwal = {
      id: Date.now(),
      kodeTransaksi: "TRX-IN-" + String(daftarTransaksi.length + 1).padStart(3, "0"),
      tanggal: new Date().toISOString().slice(0, 10),
      jenis: "masuk",
      produkId: produkBaru.id,
      namaProduk: produkBaru.nama,
      jumlah: produkBaru.stok,
      hargaSatuan: produkBaru.hargaBeli,
      biayaTambahan: 0,
      totalBiaya: produkBaru.stok * produkBaru.hargaBeli,
      pihak: "Input Produk Baru",
      keterangan: "Stok awal produk baru (" + produkBaru.kode + ")"
    };
    daftarTransaksi.unshift(trxAwal);
    saveTransaksiList(daftarTransaksi);
  }

  kirimKeGoogleSheets("tambahProduk", {
    produk: produkBaru,
    transaksi: trxAwal
  });

  return produkBaru;
}

function perbaruiProdukDB(produkId, perubahan) {
  const daftarProduk = getProdukList();
  const indexProduk = daftarProduk.findIndex(function (produk) {
    return Number(produk.id) === Number(produkId);
  });

  if (indexProduk === -1) {
    return { sukses: false, pesan: "Produk tidak ditemukan di database." };
  }

  const produkLama = daftarProduk[indexProduk];
  const kode = String(perubahan.kode || "").trim();
  const nama = String(perubahan.nama || "").trim();
  const kategori = String(perubahan.kategori || "").trim();
  const hargaBeli = Number(perubahan.hargaBeli);
  const hargaJual = Number(perubahan.hargaJual);
  const stok = Number(perubahan.stok);
  const gambar = String(perubahan.gambar || produkLama.gambar || "").trim();

  if (!kode || !nama || !kategori || nama.length < 3) {
    return { sukses: false, pesan: "Kode, nama, dan kategori produk wajib diisi." };
  }
  if (daftarProduk.some(function (produk) {
    return Number(produk.id) !== Number(produkId) && produk.kode.toLowerCase() === kode.toLowerCase();
  })) {
    return { sukses: false, pesan: "Kode produk sudah digunakan." };
  }
  if (!Number.isFinite(hargaBeli) || hargaBeli <= 0 || !Number.isFinite(hargaJual) || hargaJual <= 0) {
    return { sukses: false, pesan: "Harga beli dan harga jual harus lebih dari Rp 0." };
  }
  if (!Number.isInteger(stok) || stok < 0) {
    return { sukses: false, pesan: "Stok harus berupa bilangan bulat dan tidak boleh negatif." };
  }

  const produkBaru = Object.assign({}, produkLama, {
    kode: kode,
    nama: nama,
    kategori: kategori,
    hargaBeli: hargaBeli,
    hargaJual: hargaJual,
    stok: stok,
    gambar: gambar,
    deskripsi: String(perubahan.deskripsi || "").trim()
  });
  daftarProduk[indexProduk] = produkBaru;
  saveProdukList(daftarProduk);

  const daftarTransaksi = getTransaksiList();
  let transaksiBerubah = false;
  for (let i = 0; i < daftarTransaksi.length; i++) {
    if (Number(daftarTransaksi[i].produkId) === Number(produkId)) {
      daftarTransaksi[i].namaProduk = nama;
      transaksiBerubah = true;
    }
  }
  if (transaksiBerubah) saveTransaksiList(daftarTransaksi);

  return { sukses: true, data: produkBaru };
}

function perbaruiTransaksiDB(transaksiId, perubahan) {
  const daftarTransaksi = getTransaksiList();
  const indexTransaksi = daftarTransaksi.findIndex(function (transaksi) {
    return String(transaksi.id) === String(transaksiId);
  });
  if (indexTransaksi === -1) {
    return { sukses: false, pesan: "Transaksi tidak ditemukan di database." };
  }

  const lama = daftarTransaksi[indexTransaksi];
  const daftarProduk = getProdukList();
  const produkBaru = daftarProduk.find(function (produk) {
    return Number(produk.id) === Number(perubahan.produkId);
  });
  const jenis = String(perubahan.jenis || "");
  const kodeTransaksi = String(perubahan.kodeTransaksi || "").trim();
  const tanggal = String(perubahan.tanggal || "");
  const jumlah = Number(perubahan.jumlah);
  const hargaSatuan = Number(perubahan.hargaSatuan);
  const biayaTambahan = Number(perubahan.biayaTambahan);
  const pihak = String(perubahan.pihak || "").trim();

  if (!produkBaru) return { sukses: false, pesan: "Produk transaksi tidak ditemukan." };
  if (jenis !== "masuk" && jenis !== "keluar") {
    return { sukses: false, pesan: "Jenis transaksi tidak valid." };
  }
  if (!kodeTransaksi || daftarTransaksi.some(function (transaksi) {
    return String(transaksi.id) !== String(transaksiId) &&
      String(transaksi.kodeTransaksi).toLowerCase() === kodeTransaksi.toLowerCase();
  })) {
    return { sukses: false, pesan: "Kode transaksi kosong atau sudah digunakan." };
  }
  const awalanKode = jenis === "masuk" ? "TRX-IN-" : "TRX-OUT-";
  if (!kodeTransaksi.startsWith(awalanKode)) {
    return { sukses: false, pesan: "Awalan kode transaksi harus sesuai jenis barang masuk atau keluar." };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) {
    return { sukses: false, pesan: "Tanggal transaksi tidak valid." };
  }
  if (!Number.isInteger(jumlah) || jumlah <= 0) {
    return { sukses: false, pesan: "Jumlah barang harus berupa bilangan bulat lebih dari 0." };
  }
  if (!Number.isFinite(hargaSatuan) || hargaSatuan <= 0 ||
      !Number.isFinite(biayaTambahan) || biayaTambahan < 0) {
    return { sukses: false, pesan: "Harga satuan harus lebih dari 0 dan biaya tambahan tidak boleh negatif." };
  }
  if (pihak.length < 3) return { sukses: false, pesan: "Supplier atau pembeli minimal 3 karakter." };

  const produkLama = daftarProduk.find(function (produk) {
    return Number(produk.id) === Number(lama.produkId);
  });
  if (produkLama) {
    produkLama.stok += lama.jenis === "masuk" ? -Number(lama.jumlah) : Number(lama.jumlah);
    if (produkLama.stok < 0) {
      return {
        sukses: false,
        pesan: "Stok tidak cukup untuk mengoreksi transaksi lama. Sesuaikan stok produk terlebih dahulu."
      };
    }
  }

  if (jenis === "keluar" && produkBaru.stok < jumlah) {
    return {
      sukses: false,
      pesan: "Stok " + produkBaru.nama + " tidak mencukupi (tersisa " + produkBaru.stok + " pcs)."
    };
  }

  produkBaru.stok += jenis === "masuk" ? jumlah : -jumlah;
  const transaksiBaru = Object.assign({}, lama, {
    kodeTransaksi: kodeTransaksi,
    tanggal: tanggal,
    jenis: jenis,
    produkId: produkBaru.id,
    namaProduk: produkBaru.nama,
    jumlah: jumlah,
    hargaSatuan: hargaSatuan,
    biayaTambahan: biayaTambahan,
    totalBiaya: (jumlah * hargaSatuan) + biayaTambahan,
    pihak: pihak,
    keterangan: String(perubahan.keterangan || "-").trim() || "-"
  });

  daftarTransaksi[indexTransaksi] = transaksiBaru;
  saveProdukList(daftarProduk);
  saveTransaksiList(daftarTransaksi);
  return { sukses: true, data: transaksiBaru, produk: produkBaru };
}

function resetDatabaseKeAwal() {
  localStorage.setItem(DB_KEY_PRODUK, JSON.stringify(PRODUK_AWAL));
  localStorage.setItem(DB_KEY_TRANSAKSI, JSON.stringify(TRANSAKSI_AWAL));
  localStorage.setItem(DB_KEY_KERANJANG, JSON.stringify([]));
  localStorage.removeItem(DB_KEY_PRODUK_GAMBAR_IMPORTED);
  initDatabase();
}

initDatabase();
