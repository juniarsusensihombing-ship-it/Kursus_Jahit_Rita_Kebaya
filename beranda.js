// beranda.js: 3 item unggulan dirender otomatis dari data
const wadahUnggulan = document.getElementById('unggulan-list');
if (wadahUnggulan) {
  KATALOG.slice(0, 3).forEach((item) => wadahUnggulan.appendChild(buatKartu(item)));
  amatiMuncul(wadahUnggulan);
}
