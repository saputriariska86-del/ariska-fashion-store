// Logika utama ARISKA Fashion Store

const NAMA_TOKO = "ARISKA Fashion Store";
let tokoBuka = true;
let kategoriAktif = "Semua";
let filterJenisTransaksi = "semua";
let idProdukSedangDiedit = null;
let idTransaksiSedangDiedit = null;
let gambarEditUploadDataUrl = "";
let gambarProdukSebelumEdit = "";
let gambarEditSedangDiproses = false;
let urutanProsesFotoEdit = 0;
let gambarUploadSedangDiproses = false;
let urutanProsesFotoBaru = 0;

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "ariska123";
const SESSION_ADMIN_KEY = "ariska_admin_login";

function formatRupiah(angka) {
  const nilai = Number(angka) || 0;
  return "Rp " + nilai.toLocaleString("id-ID");
}

function tampilkanToast(pesan) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = pesan;
  toastEl.classList.add("show");
  setTimeout(function () {
    toastEl.classList.remove("show");
  }, 2800);
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("navLinks");
  if (navLinks) {
    navLinks.classList.toggle("open");
  }
}

function perbaruiBadgeKeranjang() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  const keranjang = getKeranjang();
  let totalItem = 0;

  for (let i = 0; i < keranjang.length; i++) {
    totalItem = totalItem + keranjang[i].jumlah;
  }
  badge.textContent = totalItem;
}


function renderKatalog() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const daftarProduk = getProdukList();
  const inputCari = document.getElementById("searchProduk");
  const kataKunci = inputCari ? inputCari.value.trim().toLowerCase() : "";

  grid.innerHTML = "";
  let jumlahTampil = 0;

  for (let i = 0; i < daftarProduk.length; i++) {
    const item = daftarProduk[i];
    const cocokKategori = kategoriAktif === "Semua" || item.kategori === kategoriAktif;
    const cocokCari =
      item.nama.toLowerCase().includes(kataKunci) ||
      item.kategori.toLowerCase().includes(kataKunci) ||
      item.kode.toLowerCase().includes(kataKunci);

    if (cocokKategori && cocokCari) {
      jumlahTampil++;

      let kelasStok = "stock-ok";
      let labelStok = "Stok: " + item.stok + " pcs";
      let tombolDisabled = "";
      let teksTombol = "+ Tambah ke Keranjang";

      const hargaBelumDiatur = Number(item.hargaBeli) <= 0 || Number(item.hargaJual) <= 0;
      if (hargaBelumDiatur) {
        kelasStok = "stock-empty";
        labelStok = "Harga belum diatur";
        tombolDisabled = "disabled";
        teksTombol = "Belum tersedia";
      } else if (item.stok <= 0) {
        kelasStok = "stock-empty";
        labelStok = "Stok Habis";
        tombolDisabled = "disabled";
        teksTombol = "Habis Terjual";
      } else if (item.stok <= 5) {
        kelasStok = "stock-low";
        labelStok = "Sisa " + item.stok + " pcs!";
      }

      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${item.gambar}" alt="${item.nama}" onerror="this.onerror=null;this.src='images/produk-default.svg'">
          <span class="product-cat">${item.kategori}</span>
        </div>
        <div class="product-body">
          <h3>${item.nama}</h3>
          <p class="product-desc">${item.deskripsi}</p>
          <div class="product-meta">
            <span class="product-price">${hargaBelumDiatur ? "Harga belum diatur" : formatRupiah(item.hargaJual)}</span>
            <span class="product-stock ${kelasStok}">${labelStok}</span>
          </div>
          <button
            class="btn btn-primary btn-sm"
            onclick="tambahKeKeranjang(${item.id})"
            ${tombolDisabled}
          >
            ${teksTombol}
          </button>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  if (jumlahTampil === 0) {
    grid.innerHTML = `
      <div class="card-panel" style="grid-column: 1 / -1; text-align: center;">
        <p>Produk yang Anda cari tidak ditemukan. Coba kata kunci atau kategori lain.</p>
      </div>
    `;
  }


  const statProduk = document.getElementById("statTotalProduk");
  const statStok = document.getElementById("statTotalStok");
  if (statProduk && statStok) {
    let totalStok = 0;
    for (let i = 0; i < daftarProduk.length; i++) {
      totalStok = totalStok + Number(daftarProduk[i].stok);
    }
    statProduk.textContent = daftarProduk.length + " Model";
    statStok.textContent = totalStok + " Pcs";
  }
}

function pilihKategori(kategori, tombolEl) {
  kategoriAktif = kategori;
  const semuaPill = document.querySelectorAll(".filter-pill");
  for (let i = 0; i < semuaPill.length; i++) {
    semuaPill[i].classList.remove("active");
  }
  if (tombolEl) {
    tombolEl.classList.add("active");
  }
  renderKatalog();
}

function tambahKeKeranjang(produkId) {
  const produk = cariProdukById(produkId);
  if (!produk) return;

  if (produk.stok <= 0) {
    tampilkanToast("Maaf, stok produk ini sedang habis.");
    return;
  }

  const keranjang = getKeranjang();
  let ditemukan = false;

  for (let i = 0; i < keranjang.length; i++) {
    if (keranjang[i].produkId === produk.id) {
      if (keranjang[i].jumlah + 1 > produk.stok) {
        tampilkanToast("Jumlah melebihi stok tersedia (" + produk.stok + " pcs).");
        return;
      }
      keranjang[i].jumlah = keranjang[i].jumlah + 1;
      ditemukan = true;
      break;
    }
  }

  if (!ditemukan) {
    keranjang.push({
      produkId: produk.id,
      nama: produk.nama,
      harga: produk.hargaJual,
      jumlah: 1
    });
  }

  saveKeranjang(keranjang);
  perbaruiBadgeKeranjang();
  renderKeranjang();
  tampilkanToast(produk.nama + " ditambahkan ke keranjang.");
}

function ubahJumlahKeranjang(produkId, delta) {
  const keranjang = getKeranjang();
  const produk = cariProdukById(produkId);

  for (let i = 0; i < keranjang.length; i++) {
    if (keranjang[i].produkId === produkId) {
      const jumlahBaru = keranjang[i].jumlah + delta;
      if (jumlahBaru <= 0) {
        keranjang.splice(i, 1);
      } else if (produk && jumlahBaru > produk.stok) {
        tampilkanToast("Maksimal stok tersedia adalah " + produk.stok + " pcs.");
        return;
      } else {
        keranjang[i].jumlah = jumlahBaru;
      }
      break;
    }
  }

  saveKeranjang(keranjang);
  perbaruiBadgeKeranjang();
  renderKeranjang();
}

function hitungRingkasanKeranjang() {
  const keranjang = getKeranjang();
  let subtotal = 0;

  for (let i = 0; i < keranjang.length; i++) {
    subtotal = subtotal + keranjang[i].harga * keranjang[i].jumlah;
  }

  const selectPengiriman = document.getElementById("checkoutPengiriman");
  const metodeKirim = selectPengiriman ? selectPengiriman.value : "Reguler";
  let ongkir = 0;

  if (subtotal === 0) {
    ongkir = 0;
  } else if (metodeKirim === "Ambil di Toko") {
    ongkir = 0;
  } else if (metodeKirim === "Express") {
    ongkir = 28000;
  } else {
    ongkir = 15000;
  }

  const totalBayar = subtotal + ongkir;

  return {
    subtotal: subtotal,
    ongkir: ongkir,
    totalBayar: totalBayar
  };
}

function renderKeranjang() {
  const cartList = document.getElementById("cartList");
  if (!cartList) return;

  const keranjang = getKeranjang();
  cartList.innerHTML = "";

  if (keranjang.length === 0) {
    cartList.innerHTML = `
      <p style="color: var(--text-muted); font-size: 0.92rem; padding: 0.6rem 0;">
        Keranjang masih kosong. Silakan pilih baju dari katalog di atas.
      </p>
    `;
  } else {
    for (let i = 0; i < keranjang.length; i++) {
      const item = keranjang[i];
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div class="cart-item-info">
          <strong>${item.nama}</strong>
          <span>${formatRupiah(item.harga)} x ${item.jumlah} = <b>${formatRupiah(item.harga * item.jumlah)}</b></span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="ubahJumlahKeranjang(${item.produkId}, -1)">-</button>
          <span>${item.jumlah}</span>
          <button type="button" class="qty-btn" onclick="ubahJumlahKeranjang(${item.produkId}, 1)">+</button>
        </div>
      `;
      cartList.appendChild(div);
    }
  }

  const ringkasan = hitungRingkasanKeranjang();
  document.getElementById("sumSubtotal").textContent = formatRupiah(ringkasan.subtotal);
  document.getElementById("sumOngkir").textContent = formatRupiah(ringkasan.ongkir);
  document.getElementById("sumTotal").textContent = formatRupiah(ringkasan.totalBayar);
}

function prosesCheckout(event) {
  event.preventDefault();

  const errorBox = document.getElementById("checkoutError");
  errorBox.style.display = "none";

  const keranjang = getKeranjang();
  const nama = document.getElementById("checkoutNama").value.trim();
  const telepon = document.getElementById("checkoutTelepon").value.trim();
  const alamat = document.getElementById("checkoutAlamat").value.trim();
  const metodeBayar = document.getElementById("checkoutBayar").value;
  const metodeKirim = document.getElementById("checkoutPengiriman").value;

  if (keranjang.length === 0) {
    errorBox.textContent = "Keranjang belanja masih kosong. Pilih minimal 1 produk terlebih dahulu.";
    errorBox.style.display = "block";
    return false;
  }
  if (nama.length < 3) {
    errorBox.textContent = "Nama lengkap minimal harus 3 karakter.";
    errorBox.style.display = "block";
    return false;
  }
  if (!/^[0-9]{10,14}$/.test(telepon)) {
    errorBox.textContent = "Nomor WhatsApp harus berupa 10 sampai 14 digit angka.";
    errorBox.style.display = "block";
    return false;
  }
  if (alamat.length < 8) {
    errorBox.textContent = "Mohon isi alamat pengiriman lengkap (minimal 8 karakter).";
    errorBox.style.display = "block";
    return false;
  }

  const ringkasan = hitungRingkasanKeranjang();
  const daftarNota = [];

 
  for (let i = 0; i < keranjang.length; i++) {
    const item = keranjang[i];
    const hasil = catatTransaksiBarang({
      jenis: "keluar",
      produkId: item.produkId,
      jumlah: item.jumlah,
      hargaSatuan: item.harga,
      biayaTambahan: i === 0 ? ringkasan.ongkir : 0,
      pihak: "Pelanggan - " + nama,
      keterangan: "Checkout Web (" + metodeBayar + " / " + metodeKirim + ") | HP: " + telepon
    });

    if (!hasil.sukses) {
      errorBox.textContent = hasil.pesan;
      errorBox.style.display = "block";
      return false;
    }
    daftarNota.push(hasil.data.kodeTransaksi + " - " + item.nama + " (" + item.jumlah + " pcs)");
  }

  
  saveKeranjang([]);
  perbaruiBadgeKeranjang();
  renderKeranjang();
  renderKatalog();
  document.getElementById("checkoutForm").reset();

  // Tampilkan modal struk transaksi
  const receiptModal = document.getElementById("receiptModal");
  const receiptDetail = document.getElementById("receiptDetail");
  if (receiptModal && receiptDetail) {
    receiptDetail.innerHTML = `
      <p><strong>Pembeli:</strong> ${nama} (${telepon})</p>
      <p><strong>Alamat:</strong> ${alamat}</p>
      <p><strong>Pembayaran:</strong> ${metodeBayar} | <strong>Pengiriman:</strong> ${metodeKirim}</p>
      <hr style="margin: 0.6rem 0; border: none; border-top: 1px dashed var(--border);">
      <p><strong>Rincian Pesanan:</strong></p>
      <ul style="padding-left: 1.1rem; margin: 0.4rem 0;">
        ${daftarNota.map(n => "<li>" + n + "</li>").join("")}
      </ul>
      <p>Subtotal: ${formatRupiah(ringkasan.subtotal)}</p>
      <p>Ongkos kirim: ${formatRupiah(ringkasan.ongkir)}</p>
      <p style="font-size: 1.05rem; margin-top: 0.5rem;"><strong>Total Pesanan: ${formatRupiah(ringkasan.totalBayar)}</strong></p>
    `;
    receiptModal.classList.add("open");
  }

  tampilkanToast("Pesanan berhasil dicatat.");
  return false;
}

function tutupModalStruk() {
  const modal = document.getElementById("receiptModal");
  if (modal) modal.classList.remove("open");
}

function scrollKeKeranjang() {
  const el = document.getElementById("checkoutSection");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = "index.html#checkoutSection";
  }
}


function isiSelectProdukTransaksi() {
  const select = document.getElementById("trxProduk");
  if (!select) return;

  const daftarProduk = getProdukList();
  select.innerHTML = "";
  for (let i = 0; i < daftarProduk.length; i++) {
    const p = daftarProduk[i];
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.kode + " - " + p.nama + " (Stok: " + p.stok + ")";
    select.appendChild(opt);
  }
  otomatisIsiHargaTransaksi();
}

function otomatisIsiHargaTransaksi() {
  const selectProduk = document.getElementById("trxProduk");
  const selectJenis = document.getElementById("trxJenis");
  const inputHarga = document.getElementById("trxHargaSatuan");
  if (!selectProduk || !selectJenis || !inputHarga) return;

  const produk = cariProdukById(selectProduk.value);
  if (!produk) return;

  
  if (selectJenis.value === "masuk") {
    inputHarga.value = produk.hargaBeli;
  } else {
    inputHarga.value = produk.hargaJual;
  }
}

function hitungRekapKeuangan() {
  const elStok = document.getElementById("kpiTotalStok");
  if (!elStok) return;

  const daftarProduk = getProdukList();
  const daftarTransaksi = getTransaksiList();

  let totalStok = 0;
  for (let i = 0; i < daftarProduk.length; i++) {
    totalStok = totalStok + Number(daftarProduk[i].stok);
  }

  let qtyMasuk = 0;
  let biayaMasuk = 0;
  let qtyKeluar = 0;
  let pendapatanKeluar = 0;
  let totalBiayaTambahan = 0;

  for (let i = 0; i < daftarTransaksi.length; i++) {
    const t = daftarTransaksi[i];
    totalBiayaTambahan = totalBiayaTambahan + Number(t.biayaTambahan || 0);

    if (t.jenis === "masuk") {
      qtyMasuk = qtyMasuk + Number(t.jumlah);
      biayaMasuk = biayaMasuk + Number(t.totalBiaya);
    } else if (t.jenis === "keluar") {
      qtyKeluar = qtyKeluar + Number(t.jumlah);
      pendapatanKeluar = pendapatanKeluar + Number(t.totalBiaya);
    }
  }

  const selisihKas = pendapatanKeluar - biayaMasuk;

  elStok.textContent = totalStok + " pcs";
  document.getElementById("kpiMasukBiaya").textContent = formatRupiah(biayaMasuk);
  document.getElementById("kpiMasukQty").textContent = "Total " + qtyMasuk + " pcs barang masuk";
  document.getElementById("kpiKeluarBiaya").textContent = formatRupiah(pendapatanKeluar);
  document.getElementById("kpiKeluarQty").textContent = "Total " + qtyKeluar + " pcs barang keluar";
  document.getElementById("kpiSelisih").textContent = formatRupiah(selisihKas);
  document.getElementById("kpiBiayaTambahan").textContent =
    "Termasuk ongkir/biaya admin: " + formatRupiah(totalBiayaTambahan);
}

function renderTabelTransaksi() {
  const tbody = document.getElementById("tbodyTransaksi");
  if (!tbody) return;

  const daftarTransaksi = getTransaksiList();
  const searchInput = document.getElementById("searchTransaksi");
  const kataKunci = searchInput ? searchInput.value.trim().toLowerCase() : "";

  tbody.innerHTML = "";
  let adaData = false;

  for (let i = 0; i < daftarTransaksi.length; i++) {
    const t = daftarTransaksi[i];
    const cocokJenis = filterJenisTransaksi === "semua" || t.jenis === filterJenisTransaksi;
    const cocokCari =
      t.kodeTransaksi.toLowerCase().includes(kataKunci) ||
      t.namaProduk.toLowerCase().includes(kataKunci) ||
      t.pihak.toLowerCase().includes(kataKunci);

    if (cocokJenis && cocokCari) {
      adaData = true;
      const badgeJenis =
        t.jenis === "masuk"
          ? '<span class="badge badge-in">Barang Masuk</span>'
          : '<span class="badge badge-out">Barang Keluar</span>';

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${t.kodeTransaksi}</strong><br><small>${t.tanggal}</small></td>
        <td>${badgeJenis}</td>
        <td>${t.namaProduk}</td>
        <td><strong>${t.jumlah} pcs</strong></td>
        <td>${formatRupiah(t.hargaSatuan)}</td>
        <td>${formatRupiah(t.biayaTambahan)}</td>
        <td><strong>${formatRupiah(t.totalBiaya)}</strong></td>
        <td>${t.pihak}<br><small style="color:var(--text-muted)">${t.keterangan}</small></td>
        <td><button type="button" class="btn btn-outline btn-sm" onclick="bukaEditTransaksi(${Number(t.id)})" aria-label="Edit transaksi">Edit</button></td>
      `;
      tbody.appendChild(tr);
    }
  }

  if (!adaData) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:1.5rem;">Tidak ada data transaksi yang sesuai filter.</td></tr>`;
  }
}

function filterTransaksi(jenis, tombolEl) {
  filterJenisTransaksi = jenis;
  const semuaPill = document.querySelectorAll(".trx-filter-pill");
  for (let i = 0; i < semuaPill.length; i++) {
    semuaPill[i].classList.remove("active");
  }
  if (tombolEl) tombolEl.classList.add("active");
  renderTabelTransaksi();
}

function renderTabelProdukAdmin() {
  const tbody = document.getElementById("tbodyProdukAdmin");
  if (!tbody) return;

  const daftarProduk = getProdukList();
  tbody.innerHTML = "";

  for (let i = 0; i < daftarProduk.length; i++) {
    const p = daftarProduk[i];
    const margin = p.hargaJual - p.hargaBeli;
    const hargaBeliTampilan = Number(p.hargaBeli) > 0 ? formatRupiah(p.hargaBeli) : "Belum diatur";
    const hargaJualTampilan = Number(p.hargaJual) > 0
      ? formatRupiah(p.hargaJual) + (Number(p.hargaBeli) > 0
        ? '<br><small style="color:var(--success)">Margin: ' + formatRupiah(margin) + "</small>"
        : "")
      : "Belum diatur";
    const badgeStok =
      p.stok <= 5
        ? '<span class="badge badge-warn">' + p.stok + " pcs</span>"
        : '<span class="badge badge-in">' + p.stok + " pcs</span>";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><img src="${p.gambar}" alt="${p.nama}" class="thumb-sm" onerror="this.onerror=null;this.src='images/produk-default.svg'"></td>
      <td><strong>${p.kode}</strong><br>${p.nama}</td>
      <td>${p.kategori}</td>
      <td>${hargaBeliTampilan}</td>
      <td>${hargaJualTampilan}</td>
      <td>${badgeStok}</td>
      <td>
        <button type="button" class="btn btn-outline btn-sm" onclick="bukaEditProduk(${Number(p.id)})" aria-label="Edit produk">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="hapusProdukAdmin(${p.id})">Hapus</button>
      </td>
    `;
    tbody.appendChild(tr);
  }
}

function bukaEditProduk(produkId) {
  const produk = getProdukList().find(function (item) {
    return Number(item.id) === Number(produkId);
  });
  if (!produk) {
    tampilkanToast("Produk tidak ditemukan.");
    return;
  }

  idProdukSedangDiedit = produk.id;
  document.getElementById("editProdKode").value = produk.kode;
  document.getElementById("editProdNama").value = produk.nama;
  document.getElementById("editProdKategori").value = produk.kategori;
  document.getElementById("editProdHargaBeli").value = produk.hargaBeli;
  document.getElementById("editProdHargaJual").value = produk.hargaJual;
  document.getElementById("editProdStok").value = produk.stok;
  document.getElementById("editProdDeskripsi").value = produk.deskripsi || "";
  document.getElementById("editProdGambarPath").value =
    String(produk.gambar || "").startsWith("data:") ? "" : (produk.gambar || "");
  document.getElementById("editProdUploadFoto").value = "";
  gambarEditUploadDataUrl = "";
  gambarEditSedangDiproses = false;
  urutanProsesFotoEdit++;
  gambarProdukSebelumEdit = produk.gambar || "images/produk-default.svg";
  const preview = document.getElementById("editPreviewFoto");
  preview.src = gambarProdukSebelumEdit;
  preview.style.display = "block";
  document.getElementById("editProdError").style.display = "none";
  document.getElementById("editProdukModal").classList.add("open");
  document.getElementById("editProdNama").focus();
}

function tutupModalEditProduk() {
  document.getElementById("editProdukModal").classList.remove("open");
  document.getElementById("editProdUploadFoto").value = "";
  gambarEditUploadDataUrl = "";
  gambarEditSedangDiproses = false;
  urutanProsesFotoEdit++;
  gambarProdukSebelumEdit = "";
  idProdukSedangDiedit = null;
}

function ubahPathFotoProdukEdit(inputEl) {
  urutanProsesFotoEdit++;
  gambarEditSedangDiproses = false;
  gambarEditUploadDataUrl = "";
  document.getElementById("editProdUploadFoto").value = "";
  const preview = document.getElementById("editPreviewFoto");
  preview.src = inputEl.value.trim() || gambarProdukSebelumEdit || "images/produk-default.svg";
  preview.style.display = "block";
}

function optimalkanFotoUntukSheets(file, selesai, gagal) {
  const reader = new FileReader();
  reader.onload = function (event) {
    const sumber = event.target && event.target.result;
    if (typeof sumber !== "string") {
      gagal("Foto tidak dapat dibaca. Coba pilih file lain.");
      return;
    }
    if (sumber.length <= 45000) {
      selesai(sumber);
      return;
    }

    const image = new Image();
    image.onload = function () {
      const maxSisi = Math.max(image.naturalWidth, image.naturalHeight);
      let skala = Math.min(1, 640 / maxSisi);
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) {
        gagal("Foto tidak dapat diproses di browser ini.");
        return;
      }

      while (skala >= 0.2) {
        canvas.width = Math.max(1, Math.round(image.naturalWidth * skala));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * skala));
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        for (let kualitas = 0.82; kualitas >= 0.42; kualitas -= 0.1) {
          let hasilFoto;
          try {
            hasilFoto = canvas.toDataURL("image/jpeg", kualitas);
          } catch (error) {
            gagal("Foto tidak dapat dikompresi. Coba pilih file gambar lain.");
            return;
          }
          if (hasilFoto.length <= 45000) {
            selesai(hasilFoto);
            return;
          }
        }
        skala *= 0.8;
      }
      gagal("Ukuran foto masih terlalu besar setelah diproses. Coba pilih foto lain.");
    };
    image.onerror = function () {
      gagal("Foto tidak dapat diproses. Coba pilih file gambar lain.");
    };
    image.src = sumber;
  };
  reader.onerror = function () {
    gagal("Foto tidak dapat dibaca. Coba pilih file lain.");
  };
  reader.readAsDataURL(file);
}

function previewEditUploadFoto(inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;

  const urutan = ++urutanProsesFotoEdit;
  gambarEditUploadDataUrl = "";
  gambarEditSedangDiproses = false;
  const errorBox = document.getElementById("editProdError");
  if (!file.type.startsWith("image/")) {
    errorBox.textContent = "File harus berupa gambar.";
    errorBox.style.display = "block";
    inputEl.value = "";
    return;
  }

  gambarEditSedangDiproses = true;
  optimalkanFotoUntukSheets(file, function (hasilFoto) {
    if (urutan !== urutanProsesFotoEdit) return;
    gambarEditUploadDataUrl = hasilFoto;
    gambarEditSedangDiproses = false;
    document.getElementById("editProdGambarPath").value = "";
    const preview = document.getElementById("editPreviewFoto");
    preview.src = gambarEditUploadDataUrl;
    preview.style.display = "block";
    errorBox.style.display = "none";
  }, function (pesan) {
    if (urutan !== urutanProsesFotoEdit) return;
    gambarEditSedangDiproses = false;
    inputEl.value = "";
    errorBox.textContent = pesan;
    errorBox.style.display = "block";
  });
}

async function simpanEditProduk(event) {
  event.preventDefault();
  const errorBox = document.getElementById("editProdError");
  if (gambarEditSedangDiproses) {
    errorBox.textContent = "Tunggu sampai foto selesai diproses.";
    errorBox.style.display = "block";
    return false;
  }
  errorBox.style.display = "none";

  const hasil = perbaruiProdukDB(idProdukSedangDiedit, {
    kode: document.getElementById("editProdKode").value,
    nama: document.getElementById("editProdNama").value,
    kategori: document.getElementById("editProdKategori").value,
    hargaBeli: document.getElementById("editProdHargaBeli").value,
    hargaJual: document.getElementById("editProdHargaJual").value,
    stok: document.getElementById("editProdStok").value,
    deskripsi: document.getElementById("editProdDeskripsi").value,
    gambar: gambarEditUploadDataUrl ||
      document.getElementById("editProdGambarPath").value.trim() ||
      gambarProdukSebelumEdit
  });
  if (!hasil.sukses) {
    errorBox.textContent = hasil.pesan;
    errorBox.style.display = "block";
    return false;
  }

  tutupModalEditProduk();
  isiSelectProdukTransaksi();
  hitungRekapKeuangan();
  renderTabelTransaksi();
  renderTabelProdukAdmin();
  renderKatalog();
  await sinkronSetelahEdit("Perubahan produk berhasil disimpan.");
  return false;
}

function bukaEditTransaksi(transaksiId) {
  const transaksi = getTransaksiList().find(function (item) {
    return String(item.id) === String(transaksiId);
  });
  if (!transaksi) {
    tampilkanToast("Transaksi tidak ditemukan.");
    return;
  }

  const selectProduk = document.getElementById("editTrxProduk");
  selectProduk.innerHTML = "";
  const daftarProduk = getProdukList();
  for (let i = 0; i < daftarProduk.length; i++) {
    const option = document.createElement("option");
    option.value = daftarProduk[i].id;
    option.textContent = daftarProduk[i].kode + " - " + daftarProduk[i].nama;
    selectProduk.appendChild(option);
  }

  idTransaksiSedangDiedit = transaksi.id;
  document.getElementById("editTrxKode").value = transaksi.kodeTransaksi;
  document.getElementById("editTrxTanggal").value = String(transaksi.tanggal).slice(0, 10);
  document.getElementById("editTrxJenis").value = transaksi.jenis;
  selectProduk.value = String(transaksi.produkId);
  document.getElementById("editTrxJumlah").value = transaksi.jumlah;
  document.getElementById("editTrxHargaSatuan").value = transaksi.hargaSatuan;
  document.getElementById("editTrxBiayaTambahan").value = transaksi.biayaTambahan || 0;
  document.getElementById("editTrxPihak").value = transaksi.pihak;
  document.getElementById("editTrxKeterangan").value = transaksi.keterangan || "";
  document.getElementById("editTrxError").style.display = "none";
  document.getElementById("editTransaksiModal").classList.add("open");
  document.getElementById("editTrxKode").focus();
}

function tutupModalEditTransaksi() {
  document.getElementById("editTransaksiModal").classList.remove("open");
  idTransaksiSedangDiedit = null;
}

async function simpanEditTransaksi(event) {
  event.preventDefault();
  const errorBox = document.getElementById("editTrxError");
  errorBox.style.display = "none";

  const hasil = perbaruiTransaksiDB(idTransaksiSedangDiedit, {
    kodeTransaksi: document.getElementById("editTrxKode").value,
    tanggal: document.getElementById("editTrxTanggal").value,
    jenis: document.getElementById("editTrxJenis").value,
    produkId: document.getElementById("editTrxProduk").value,
    jumlah: document.getElementById("editTrxJumlah").value,
    hargaSatuan: document.getElementById("editTrxHargaSatuan").value,
    biayaTambahan: document.getElementById("editTrxBiayaTambahan").value,
    pihak: document.getElementById("editTrxPihak").value,
    keterangan: document.getElementById("editTrxKeterangan").value
  });
  if (!hasil.sukses) {
    errorBox.textContent = hasil.pesan;
    errorBox.style.display = "block";
    return false;
  }

  tutupModalEditTransaksi();
  isiSelectProdukTransaksi();
  hitungRekapKeuangan();
  renderTabelTransaksi();
  renderTabelProdukAdmin();
  renderKatalog();
  await sinkronSetelahEdit("Perubahan transaksi berhasil disimpan.");
  return false;
}

async function sinkronSetelahEdit(pesanSukses) {
  const hasil = await kirimKeGoogleSheets("sinkronSemua", {
    produk: getProdukList(),
    transaksi: getTransaksiList()
  });

  if (hasil && hasil.skipped) {
    tampilkanToast(pesanSukses + " Tersimpan di browser, Sheets belum dikonfigurasi.");
  } else if (!hasil || !hasil.sukses) {
    const detail = hasil.error || hasil.pesan || "Periksa koneksi Google Sheets.";
    tampilkanToast("Perubahan tersimpan di browser, tetapi gagal disinkronkan: " + detail);
  } else {
    tampilkanToast(pesanSukses + " Data Google Sheets ikut diperbarui.");
  }
}

function submitTransaksiAdmin(event) {
  event.preventDefault();

  const errorBox = document.getElementById("trxError");
  errorBox.style.display = "none";

  const jenis = document.getElementById("trxJenis").value;
  const produkId = document.getElementById("trxProduk").value;
  const jumlah = Number(document.getElementById("trxJumlah").value);
  const hargaSatuan = Number(document.getElementById("trxHargaSatuan").value);
  const biayaTambahan = Number(document.getElementById("trxBiayaTambahan").value) || 0;
  const pihak = document.getElementById("trxPihak").value.trim();
  const keterangan = document.getElementById("trxKeterangan").value.trim();
  const tanggal = document.getElementById("trxTanggal").value;

  if (jumlah <= 0) {
    errorBox.textContent = "Jumlah barang harus lebih dari 0.";
    errorBox.style.display = "block";
    return false;
  }
  if (hargaSatuan <= 0) {
    errorBox.textContent = "Harga satuan harus lebih dari Rp 0.";
    errorBox.style.display = "block";
    return false;
  }
  if (pihak.length < 3) {
    errorBox.textContent = "Nama supplier / pembeli minimal 3 karakter.";
    errorBox.style.display = "block";
    return false;
  }

  const hasil = catatTransaksiBarang({
    jenis: jenis,
    produkId: produkId,
    jumlah: jumlah,
    hargaSatuan: hargaSatuan,
    biayaTambahan: biayaTambahan,
    pihak: pihak,
    keterangan: keterangan,
    tanggal: tanggal
  });

  if (!hasil.sukses) {
    errorBox.textContent = hasil.pesan;
    errorBox.style.display = "block";
    return false;
  }

  document.getElementById("formTransaksiAdmin").reset();
  document.getElementById("trxTanggal").value = new Date().toISOString().slice(0, 10);
  isiSelectProdukTransaksi();
  hitungRekapKeuangan();
  renderTabelTransaksi();
  renderTabelProdukAdmin();
  tampilkanToast("Transaksi " + hasil.data.kodeTransaksi + " tersimpan di database!");
  return false;
}


let gambarUploadDataUrl = "";

function previewUploadFoto(inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) {
    urutanProsesFotoBaru++;
    gambarUploadSedangDiproses = false;
    gambarUploadDataUrl = "";
    return;
  }

  const urutan = ++urutanProsesFotoBaru;
  gambarUploadDataUrl = "";
  gambarUploadSedangDiproses = false;
  const errorBox = document.getElementById("prodError");
  if (!file.type.startsWith("image/")) {
    errorBox.textContent = "File harus berupa gambar.";
    errorBox.style.display = "block";
    inputEl.value = "";
    return;
  }

  gambarUploadSedangDiproses = true;
  optimalkanFotoUntukSheets(file, function (hasilFoto) {
    if (urutan !== urutanProsesFotoBaru) return;
    gambarUploadDataUrl = hasilFoto;
    gambarUploadSedangDiproses = false;
    document.getElementById("prodGambarPath").value = "";
    const preview = document.getElementById("previewFotoBaru");
    if (preview) {
      preview.src = hasilFoto;
      preview.style.display = "block";
    }
    errorBox.style.display = "none";
  }, function (pesan) {
    if (urutan !== urutanProsesFotoBaru) return;
    gambarUploadSedangDiproses = false;
    inputEl.value = "";
    errorBox.textContent = pesan;
    errorBox.style.display = "block";
  });
}

function ubahPathFotoProdukBaru(inputEl) {
  urutanProsesFotoBaru++;
  gambarUploadSedangDiproses = false;
  gambarUploadDataUrl = "";
  document.getElementById("prodUploadFoto").value = "";
  const preview = document.getElementById("previewFotoBaru");
  const path = inputEl.value.trim();
  if (preview && path) {
    preview.src = path;
    preview.style.display = "block";
  } else if (preview) {
    preview.style.display = "none";
  }
}

function submitProdukBaru(event) {
  event.preventDefault();

  const nama = document.getElementById("prodNama").value.trim();
  const kategori = document.getElementById("prodKategori").value;
  const hargaBeli = Number(document.getElementById("prodHargaBeli").value);
  const hargaJual = Number(document.getElementById("prodHargaJual").value);
  const stok = Number(document.getElementById("prodStok").value);
  const pathGambar = document.getElementById("prodGambarPath").value.trim();
  const deskripsi = document.getElementById("prodDeskripsi").value.trim();
  const errorBox = document.getElementById("prodError");

  errorBox.style.display = "none";
  if (gambarUploadSedangDiproses) {
    errorBox.textContent = "Tunggu sampai foto selesai diproses.";
    errorBox.style.display = "block";
    return false;
  }

  if (nama.length < 3) {
    errorBox.textContent = "Nama baju minimal 3 karakter.";
    errorBox.style.display = "block";
    return false;
  }
  if (hargaBeli <= 0 || hargaJual <= 0) {
    errorBox.textContent = "Harga beli dan harga jual harus lebih dari 0.";
    errorBox.style.display = "block";
    return false;
  }
  if (stok < 0) {
    errorBox.textContent = "Stok awal tidak boleh negatif.";
    errorBox.style.display = "block";
    return false;
  }

  const gambarFinal = gambarUploadDataUrl || pathGambar || "images/produk-default.svg";

  tambahProdukKeDB({
    nama: nama,
    kategori: kategori,
    hargaBeli: hargaBeli,
    hargaJual: hargaJual,
    stok: stok,
    gambar: gambarFinal,
    deskripsi: deskripsi
  });

  gambarUploadDataUrl = "";
  const preview = document.getElementById("previewFotoBaru");
  if (preview) preview.style.display = "none";

  document.getElementById("formProdukBaru").reset();
  isiSelectProdukTransaksi();
  hitungRekapKeuangan();
  renderTabelTransaksi();
  renderTabelProdukAdmin();
  tampilkanToast("Produk baru berhasil ditambahkan ke database!");
  return false;
}

function hapusProdukAdmin(produkId) {
  if (!confirm("Yakin ingin menghapus produk ini dari database katalog?")) return;

  const daftar = getProdukList();
  const hasil = [];
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id !== produkId) {
      hasil.push(daftar[i]);
    }
  }
  saveProdukList(hasil);
  kirimKeGoogleSheets("hapusProduk", { id: produkId });
  isiSelectProdukTransaksi();
  hitungRekapKeuangan();
  renderTabelProdukAdmin();
  tampilkanToast("Produk dihapus dari database.");
}

function escapeCSV(nilai) {
  const teks = String(nilai === null || nilai === undefined ? "" : nilai);
  return '"' + teks.replace(/"/g, '""') + '"';
}

function exportLaporanCSV() {
  const daftarTransaksi = getTransaksiList();
  const daftarProduk = getProdukList();

  const baris = [];
  baris.push(["LAPORAN TRANSAKSI KELUAR & MASUK BARANG - ARISKA FASHION STORE"].map(escapeCSV).join(","));
  baris.push(["Kode Transaksi", "Tanggal", "Arus Barang", "Nama Produk", "Jumlah (pcs)", "Harga Satuan", "Biaya Tambahan", "Total Biaya", "Pihak", "Keterangan"].map(escapeCSV).join(","));

  for (let i = 0; i < daftarTransaksi.length; i++) {
    const t = daftarTransaksi[i];
    baris.push([
      t.kodeTransaksi,
      t.tanggal,
      t.jenis === "masuk" ? "Barang Masuk" : "Barang Keluar",
      t.namaProduk,
      t.jumlah,
      t.hargaSatuan,
      t.biayaTambahan || 0,
      t.totalBiaya,
      t.pihak,
      t.keterangan
    ].map(escapeCSV).join(","));
  }

  baris.push("");
  baris.push(["DATA STOK & HARGA PRODUK"].map(escapeCSV).join(","));
  baris.push(["Kode", "Nama Produk", "Kategori", "Harga Modal", "Harga Jual", "Stok"].map(escapeCSV).join(","));

  for (let j = 0; j < daftarProduk.length; j++) {
    const p = daftarProduk[j];
    baris.push([
      p.kode,
      p.nama,
      p.kategori,
      p.hargaBeli,
      p.hargaJual,
      p.stok
    ].map(escapeCSV).join(","));
  }

  const csvContent = "\uFEFF" + baris.join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "laporan-ariska-fashion.csv";
  a.click();
  URL.revokeObjectURL(url);
  tampilkanToast("Laporan Spreadsheet (.csv) berhasil diunduh!");
}

function perbaruiStatusSheets() {
  const inputUrl = document.getElementById("sheetWebAppUrl");
  const badge = document.getElementById("statusSheetsBadge");
  if (!inputUrl || !badge) return;

  const url = getSheetUrl();
  inputUrl.value = url;

  if (url) {
    badge.textContent = "Terhubung";
    badge.className = "badge badge-in";
  } else {
    badge.textContent = "Belum terhubung";
    badge.className = "badge badge-warn";
  }
}

function simpanLinkSheets() {
  const inputUrl = document.getElementById("sheetWebAppUrl");
  if (!inputUrl) return;

  const url = inputUrl.value.trim();
  if (url !== "" && !url.startsWith("https://script.google.com/")) {
    tampilkanToast("Link harus berupa URL Web App Google Apps Script (https://script.google.com/...).");
    return;
  }

  saveSheetUrl(url);
  perbaruiStatusSheets();
  tampilkanToast(url ? "Link Google Sheets disimpan!" : "Koneksi Google Sheets dihapus.");
}

async function sinkronSemuaKeSheets() {
  const url = getSheetUrl();
  const errorBox = document.getElementById("sheetSyncError");
  if (!url) {
    tampilkanToast("Masukkan dan simpan link Google Sheets terlebih dahulu.");
    return;
  }

  if (errorBox) errorBox.style.display = "none";
  const daftarProduk = getProdukList();
  const produkBelumAdaHarga = daftarProduk.find(function (produk) {
    return Number(produk.hargaBeli) <= 0 || Number(produk.hargaJual) <= 0;
  });
  if (produkBelumAdaHarga) {
    const pesan = "Sinkronisasi dibatalkan karena produk \"" + produkBelumAdaHarga.nama +
      "\" belum memiliki harga beli dan harga jual. Lengkapi data produk terlebih dahulu agar Google Sheets tidak tertimpa nilai kosong.";
    if (errorBox) {
      errorBox.textContent = pesan;
      errorBox.style.display = "block";
    }
    tampilkanToast("Lengkapi harga produk sebelum mengirim ke Google Sheets.");
    return;
  }

  const fotoTerlaluBesar = daftarProduk.find(function (produk) {
    const gambar = String(produk.gambar || "");
    return gambar.startsWith("data:") && gambar.length > 45000;
  });
  if (fotoTerlaluBesar) {
    const pesan = "Foto produk \"" + fotoTerlaluBesar.nama +
      "\" terlalu besar untuk Google Sheets. Buka Edit produk, unggah ulang fotonya agar dikompres, lalu coba lagi.";
    if (errorBox) {
      errorBox.textContent = pesan;
      errorBox.style.display = "block";
    }
    tampilkanToast("Pengiriman dibatalkan: ada foto yang terlalu besar.");
    return;
  }

  tampilkanToast("Mengirim semua data ke Google Sheets...");
  const hasil = await kirimKeGoogleSheets("sinkronSemua", {
    produk: daftarProduk,
    transaksi: getTransaksiList()
  });

  if (hasil && hasil.sukses === true) {
    if (errorBox) errorBox.style.display = "none";
    tampilkanToast("Berhasil! Semua produk dan transaksi sudah masuk ke Google Sheets.");
  } else {
    const detail = (hasil && (hasil.pesan || hasil.error)) ||
      "Tidak ada pesan dari Apps Script. Periksa deployment Web App dan aksesnya.";
    if (errorBox) {
      errorBox.textContent = "Gagal mengirim ke Google Sheets: " + detail;
      errorBox.style.display = "block";
    }
    tampilkanToast("Gagal mengirim ke Sheets. Lihat pesan di bawah pengaturan koneksi.");
  }
}

async function tarikDataDariSheets() {
  tampilkanToast("Mengambil data terbaru dari Google Sheets...");
  const hasil = await ambilSemuaDariGoogleSheets();
  if (hasil.sukses) {
    perbaruiBadgeKeranjang();
    isiSelectProdukTransaksi();
    hitungRekapKeuangan();
    renderTabelTransaksi();
    renderTabelProdukAdmin();
    tampilkanToast("Data berhasil dimuat dari Google Sheets!");
  } else {
    tampilkanToast(hasil.pesan);
  }
}

async function sinkronKatalogPublik() {
  const hasil = await ambilSemuaDariGoogleSheets();
  if (hasil.sukses) {
    renderKatalog();
    renderKeranjang();
    perbaruiBadgeKeranjang();
    return;
  }

  tampilkanToast("Katalog online belum dapat diperbarui. Menampilkan data yang tersimpan di perangkat ini.");
}

function resetSemuaDatabase() {
  if (!confirm("Reset seluruh database produk dan transaksi kembali ke data awal?")) return;
  resetDatabaseKeAwal();
  perbaruiBadgeKeranjang();
  isiSelectProdukTransaksi();
  hitungRekapKeuangan();
  renderTabelTransaksi();
  renderTabelProdukAdmin();
  tampilkanToast("Database berhasil di-reset ke data awal.");
}


function isAdminLoggedIn() {
  return sessionStorage.getItem(SESSION_ADMIN_KEY) === "true";
}

function perbaruiNavAdmin() {
  const footerAdminLink = document.getElementById("footerAdminLink");
  const sudahLogin = isAdminLoggedIn();

  if (footerAdminLink) {
    if (sudahLogin) {
      footerAdminLink.textContent = "Dashboard Admin";
      footerAdminLink.href = "transaksi.html";
    } else {
      footerAdminLink.textContent = "Login Admin";
      footerAdminLink.href = "login.html";
    }
  }
}

function prosesLoginAdmin(event) {
  event.preventDefault();

  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const errorBox = document.getElementById("loginError");
  errorBox.style.display = "none";

  if (username === "" || password === "") {
    errorBox.textContent = "Username dan password wajib diisi.";
    errorBox.style.display = "block";
    return false;
  }

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_ADMIN_KEY, "true");
    tampilkanToast("Login berhasil! Mengarahkan ke Dashboard Admin...");
    setTimeout(function () {
      window.location.href = "transaksi.html";
    }, 500);
  } else {
    errorBox.textContent = "Username atau password salah.";
    errorBox.style.display = "block";
  }
  return false;
}

function logoutAdmin() {
  sessionStorage.removeItem(SESSION_ADMIN_KEY);
  tampilkanToast("Berhasil logout dari mode Admin.");
  setTimeout(function () {
    window.location.href = "login.html";
  }, 400);
}


document.addEventListener("DOMContentLoaded", function () {
  initDatabase();
  perbaruiBadgeKeranjang();
  perbaruiNavAdmin();


  if (document.getElementById("loginAdminForm") && isAdminLoggedIn()) {
    window.location.replace("transaksi.html");
    return;
  }


  renderKatalog();
  renderKeranjang();
  if (document.getElementById("productsGrid")) {
    sinkronKatalogPublik();
  }

 
  const trxTanggal = document.getElementById("trxTanggal");
  if (trxTanggal) {
    trxTanggal.value = new Date().toISOString().slice(0, 10);
  }
  isiSelectProdukTransaksi();
  hitungRekapKeuangan();
  renderTabelTransaksi();
  renderTabelProdukAdmin();
  perbaruiStatusSheets();
});
