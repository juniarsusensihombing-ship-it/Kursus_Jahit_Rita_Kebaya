// fitur.js: keranjang pilihan dengan total harga, tersimpan di localStorage
const KUNCI = 'ritakebaya-keranjang';
const pilih = document.getElementById('pilih-menu');
const jumlah = document.getElementById('jumlah');
const daftarKeranjang = document.getElementById('keranjang');
const totalEl = document.getElementById('total');
const kosongEl = document.getElementById('kosong');
const pesanEl = document.getElementById('status-fitur');
let keranjang = [];

function muat() {
  try {
    keranjang = JSON.parse(localStorage.getItem(KUNCI)) || [];
  } catch (e) {
    keranjang = [];
  }
}

function simpan() {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(keranjang));
  } catch (e) { /* penyimpanan tidak tersedia */ }
}

function gambarUlang() {
  daftarKeranjang.replaceChildren();
  let total = 0;
  keranjang.forEach((baris, i) => {
    const item = KATALOG.find((x) => x.id === baris.id);
    if (!item) return;
    const subtotal = item.harga * baris.qty;
    total += subtotal;
    const li = document.createElement('li');
    const teks = document.createElement('span');
    teks.textContent = item.nama + ' x ' + baris.qty + ' peserta = ' + formatRupiah(subtotal);
    const hapus = document.createElement('button');
    hapus.type = 'button';
    hapus.className = 'btn btn-secondary';
    hapus.textContent = 'Hapus';
    hapus.setAttribute('aria-label', 'Hapus ' + item.nama + ' dari keranjang');
    hapus.addEventListener('click', () => {
      keranjang.splice(i, 1);
      simpan();
      gambarUlang();
    });
    li.append(teks, hapus);
    daftarKeranjang.appendChild(li);
  });
  totalEl.textContent = formatRupiah(total);
  kosongEl.hidden = keranjang.length > 0;
}

KATALOG.forEach((item) => {
  const opsi = document.createElement('option');
  opsi.value = item.id;
  opsi.textContent = item.nama + ' (' + formatRupiah(item.harga) + ')';
  pilih.appendChild(opsi);
});

document.getElementById('tambah').addEventListener('click', () => {
  const id = Number(pilih.value);
  const qty = Math.max(1, Math.min(20, Number(jumlah.value) || 1));
  const ada = keranjang.find((b) => b.id === id);
  if (ada) ada.qty = Math.min(20, ada.qty + qty);
  else keranjang.push({ id, qty });
  pesanEl.textContent = 'Kelas ditambahkan ke keranjang.';
  simpan();
  gambarUlang();
});

document.getElementById('kosongkan').addEventListener('click', () => {
  keranjang = [];
  pesanEl.textContent = 'Keranjang dikosongkan.';
  simpan();
  gambarUlang();
});

muat();
gambarUlang();
