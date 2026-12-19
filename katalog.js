// katalog.js: render katalog dari array, pencarian kata kunci, filter kategori
const daftar = document.getElementById('daftar-katalog');
const kolomCari = document.getElementById('cari');
const wadahFilter = document.getElementById('filter');
const info = document.getElementById('info-hasil');
let kategoriAktif = 'Semua';

function tampilkan() {
  const kata = kolomCari.value.trim().toLowerCase();
  const hasil = KATALOG.filter((item) => {
    const cocokKategori = kategoriAktif === 'Semua' || item.kategori === kategoriAktif;
    const cocokKata = item.nama.toLowerCase().includes(kata) || item.deskripsi.toLowerCase().includes(kata);
    return cocokKategori && cocokKata;
  });
  daftar.replaceChildren();
  hasil.forEach((item) => daftar.appendChild(buatKartu(item)));
  amatiMuncul(daftar);
  info.textContent = hasil.length ? hasil.length + ' kelas ditemukan.' : 'Tidak ada kelas yang cocok dengan pencarian Anda.';
}

function buatFilter() {
  const kategori = ['Semua', ...new Set(KATALOG.map((item) => item.kategori))];
  kategori.forEach((nama) => {
    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'btn btn-secondary' + (nama === kategoriAktif ? ' aktif' : '');
    tombol.textContent = nama;
    tombol.setAttribute('aria-pressed', String(nama === kategoriAktif));
    tombol.addEventListener('click', () => {
      kategoriAktif = nama;
      wadahFilter.querySelectorAll('button').forEach((b) => {
        const aktif = b === tombol;
        b.classList.toggle('aktif', aktif);
        b.setAttribute('aria-pressed', String(aktif));
      });
      tampilkan();
    });
    wadahFilter.appendChild(tombol);
  });
}

buatFilter();
kolomCari.addEventListener('input', tampilkan);
tampilkan();
