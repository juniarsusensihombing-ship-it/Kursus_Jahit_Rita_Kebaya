// detail.js: satu halaman untuk semua item, dibaca dari parameter URL (?id=)
const parameter = new URLSearchParams(window.location.search);
const idItem = Number(parameter.get('id'));
const item = KATALOG.find((x) => x.id === idItem);
const wadah = document.getElementById('detail-isi');
const wadahTerkait = document.getElementById('terkait-list');

if (!item) {
  const pesan = document.createElement('p');
  pesan.textContent = 'Kelas tidak ditemukan. Silakan pilih kelas dari katalog.';
  wadah.appendChild(pesan);
  document.getElementById('terkait').hidden = true;
} else {
  document.title = item.nama + ' | Kursus Jahit Rita Kebaya';
  const gambar = document.createElement('img');
  gambar.src = item.gambar;
  gambar.alt = item.nama + ', kelas ' + item.kategori + ' Kursus Jahit Rita Kebaya';
  gambar.width = 800;
  gambar.height = 600;
  const teks = document.createElement('div');
  const judul = document.createElement('h1');
  judul.textContent = item.nama;
  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = item.kategori;
  const info = document.createElement('p');
  info.className = 'info';
  info.textContent = item.pertemuan + ' pertemuan';
  const deskripsi = document.createElement('p');
  deskripsi.textContent = item.deskripsi;
  const kembali = document.createElement('a');
  kembali.className = 'btn btn-secondary';
  kembali.href = 'katalog.html';
  kembali.textContent = 'Kembali ke katalog';
  const harga = document.createElement('p');
  harga.className = 'harga';
  harga.textContent = formatRupiah(item.harga);
  teks.append(judul, tag, info, harga, deskripsi, kembali);
  wadah.append(gambar, teks);

  KATALOG.filter((x) => x.kategori === item.kategori && x.id !== item.id)
    .slice(0, 3)
    .forEach((x) => wadahTerkait.appendChild(buatKartu(x)));
  amatiMuncul(wadahTerkait);
}
