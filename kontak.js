// kontak.js: validasi formulir tanpa alert(), pesan tersimpan di localStorage
const KUNCI_PESAN = 'ritakebaya-pesan';
const form = document.getElementById('form-kontak');
const status = document.getElementById('status');
const daftarPesan = document.getElementById('daftar-pesan');

const aturan = {
  nama: (v) => (v.length < 3 ? 'Nama minimal 3 karakter.' : ''),
  // Aturan khusus: nomor HP harus diawali 08 dan 10-13 digit angka
  kontak: (v) => (/^08\d{8,11}$/.test(v) ? '' : 'Nomor HP harus diawali 08 dan terdiri dari 10 sampai 13 angka.'),
  pesan: (v) => (v.length < 10 ? 'Pesan minimal 10 karakter.' : ''),
};

function cek(nama) {
  const input = form.elements[nama];
  const galat = aturan[nama](input.value.trim());
  document.getElementById('err-' + nama).textContent = galat;
  input.classList.toggle('invalid', Boolean(galat));
  input.setAttribute('aria-invalid', String(Boolean(galat)));
  return !galat;
}

function ambilPesan() {
  try {
    return JSON.parse(localStorage.getItem(KUNCI_PESAN)) || [];
  } catch (e) {
    return [];
  }
}

function tampilPesan() {
  daftarPesan.replaceChildren();
  const semua = ambilPesan();
  if (!semua.length) {
    const kosong = document.createElement('p');
    kosong.textContent = 'Belum ada pesan terkirim.';
    daftarPesan.appendChild(kosong);
    return;
  }
  semua.forEach((p) => {
    const kotak = document.createElement('div');
    kotak.className = 'pesan-item';
    const judul = document.createElement('strong');
    judul.textContent = p.nama + ' (' + p.kontak + ')';
    const isi = document.createElement('p');
    isi.textContent = p.pesan;
    const waktu = document.createElement('small');
    waktu.textContent = p.waktu;
    kotak.append(judul, isi, waktu);
    daftarPesan.appendChild(kotak);
  });
}

['nama', 'kontak', 'pesan'].forEach((n) => {
  form.elements[n].addEventListener('blur', () => cek(n));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const valid = ['nama', 'kontak', 'pesan'].map(cek).every(Boolean);
  if (!valid) {
    status.textContent = 'Periksa kembali kolom yang bertanda salah.';
    return;
  }
  const semua = ambilPesan();
  semua.unshift({
    nama: form.elements.nama.value.trim(),
    kontak: form.elements.kontak.value.trim(),
    pesan: form.elements.pesan.value.trim(),
    waktu: new Date().toLocaleString('id-ID'),
  });
  try {
    localStorage.setItem(KUNCI_PESAN, JSON.stringify(semua));
  } catch (err) { /* abaikan */ }
  form.reset();
  status.textContent = 'Pesan berhasil dikirim. Terima kasih!';
  tampilPesan();
});

tampilPesan();
