// main.js: fungsi bersama semua halaman (menu mobile, animasi scroll, kartu katalog)
document.documentElement.classList.add('js');

const formatRupiah = (angka) => 'Rp ' + Number(angka).toLocaleString('id-ID');

// Menu hamburger buatan sendiri
(function menuMobile() {
  const tombol = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (!tombol || !menu) return;
  const tutup = () => {
    menu.classList.remove('open');
    tombol.setAttribute('aria-expanded', 'false');
  };
  tombol.addEventListener('click', () => {
    const terbuka = menu.classList.toggle('open');
    tombol.setAttribute('aria-expanded', String(terbuka));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      tutup();
      tombol.focus();
    }
  });
})();

// Animasi muncul saat di-scroll
const pengamat = 'IntersectionObserver' in window
  ? new IntersectionObserver((daftar) => {
      daftar.forEach((entri) => {
        if (entri.isIntersecting) {
          entri.target.classList.add('tampil');
          pengamat.unobserve(entri.target);
        }
      });
    }, { threshold: 0.15 })
  : null;

function amatiMuncul(induk) {
  (induk || document).querySelectorAll('.reveal').forEach((el) => {
    if (pengamat) pengamat.observe(el);
    else el.classList.add('tampil');
  });
}

// Membuat satu kartu item katalog dari data
function buatKartu(item) {
  const kartu = document.createElement('article');
  kartu.className = 'card reveal';
  const gambar = document.createElement('img');
  gambar.src = item.gambar;
  gambar.alt = item.nama + ', kelas ' + item.kategori + ' Kursus Jahit Rita Kebaya';
  gambar.width = 800;
  gambar.height = 600;
  gambar.loading = 'lazy';
  const isi = document.createElement('div');
  isi.className = 'card-isi';
  const judul = document.createElement('h3');
  const tautan = document.createElement('a');
  tautan.href = 'detail.html?id=' + item.id;
  tautan.textContent = item.nama;
  judul.appendChild(tautan);
  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = item.kategori;
  const info = document.createElement('p');
  info.className = 'info';
  info.textContent = item.pertemuan + ' pertemuan';
  const harga = document.createElement('p');
  harga.className = 'harga';
  harga.textContent = formatRupiah(item.harga);
  isi.append(judul, tag, info, harga);
  kartu.append(gambar, isi);
  return kartu;
}

amatiMuncul();
