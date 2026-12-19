// galeri.js: grid foto dan lightbox buatan sendiri (tanpa plugin)
const grid = document.getElementById('galeri-grid');
const kotak = document.getElementById('lightbox');
const fotoBesar = document.getElementById('lb-img');
const keterangan = document.getElementById('lb-ket');
let indeks = 0;
let pemicu = null;

FOTO.forEach((foto, i) => {
  const tombol = document.createElement('button');
  tombol.type = 'button';
  tombol.setAttribute('aria-label', 'Perbesar foto: ' + foto.alt);
  const gambar = document.createElement('img');
  gambar.src = foto.src;
  gambar.alt = foto.alt;
  gambar.width = 800;
  gambar.height = 600;
  gambar.loading = 'lazy';
  tombol.appendChild(gambar);
  tombol.addEventListener('click', () => buka(i, tombol));
  grid.appendChild(tombol);
});

function tampilFoto(i) {
  indeks = (i + FOTO.length) % FOTO.length;
  const foto = FOTO[indeks];
  fotoBesar.src = foto.src;
  fotoBesar.alt = foto.alt;
  keterangan.textContent = foto.alt + ' | Lokasi: ' + foto.lokasi + ' | ' + foto.tanggal + ' | Foto oleh ' + foto.pemotret;
}

function buka(i, tombol) {
  pemicu = tombol;
  tampilFoto(i);
  kotak.classList.add('buka');
  document.getElementById('lb-tutup').focus();
}

function tutup() {
  kotak.classList.remove('buka');
  if (pemicu) pemicu.focus();
}

document.getElementById('lb-tutup').addEventListener('click', tutup);
document.getElementById('lb-prev').addEventListener('click', () => tampilFoto(indeks - 1));
document.getElementById('lb-next').addEventListener('click', () => tampilFoto(indeks + 1));
kotak.addEventListener('click', (e) => { if (e.target === kotak) tutup(); });
document.addEventListener('keydown', (e) => {
  if (!kotak.classList.contains('buka')) return;
  if (e.key === 'Escape') tutup();
  if (e.key === 'ArrowLeft') tampilFoto(indeks - 1);
  if (e.key === 'ArrowRight') tampilFoto(indeks + 1);
});
