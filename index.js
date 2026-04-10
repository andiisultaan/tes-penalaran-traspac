const readline = require('readline');

const artikel = `Dalam kehidupan suatu negara, pendidikan memegang peranan yang amat
penting untuk menjamin kelangsungan hidup negara dan bangsa, karena pendidikan
merupakan wahana untuk meningkatkan dan mengembangkan kualitas sumber daya
manusia. Seiring dengan perkembangan teknologi komputer dan teknologi informasi,
sekolah-sekolah di Indonesia sudah waktunya mengembangkan Sistem Informasi
manajemennya agar mampu mengikuti perubahan jaman.
SISKO mampu memberikan kemudahan pihak pengelola menjalankan
kegiatannya dan meningkatkan kredibilitas dan akuntabilitas sekolah dimata siswa,
orang tua siswa, dan masyakat umumnya.Penerapan teknologi informasi untuk
menunjang proses pendidikan telah menjadi kebutuhan bagi lembaga pendidikan di
Indonesia. Pemanfaatan teknologi informasi ini sangat dibutuhkan untuk
meningkatkan efisiensi dan produktivitas bagi manajemen pendidikan. Keberhasilan
dalam peningkatan efisiensi dan produktivitas bagi manajemen pendidikan akan ikut
menentukan kelangsungan hidup lembaga pendidikan itu sendiri. Dengan kata lain
menunda penerapan teknologi informasi dalam lembaga pendidikan berarti menunda
kelancaran pendidikan dalam menghadapi persaingan global.
Pemanfaatan teknologi informasi diperuntukkan bagi peningkatan kinerja
lembaga pendidikan dalam upayanya meningkatkan kualitas Sumber Daya Manusia
Indonesia. Guru dan pengurus sekolah tidak lagi disibukkan oleh pekerjaan-pekerjaan
operasional, yang sesungguhnya dapat digantikan oleh komputer. Dengan demikian
dapat memberikan keuntungan dalam efisien waktu dan tenaga.
Penghematan waktu dan kecepatan penyajian informasi akibat penerapan
teknologi informasi tersebut akan memberikan kesempatan kepada guru dan pengurus
sekolah untuk meningkatkan kualitas komunikasi dan pembinaan kepada siswa.
Dengan demikian siswa akan merasa lebih dimanusiakan dalam upaya
mengembangkan kepribadian dan pengetahuannya.
Sebagai contoh yang paling utama adalah sistem penjadwalan yang harus
dilakukan setiap awal semester. Biasanya membutuhkan waktu lama untuk menyusun penjadwalan, Dengan SISKO dapat selesai dalam waktu singkat. Untuk
mempermudah bagian administrasi kurikulum sekolah, SISKO menyediakan fasilitas
istimewa yang merupakan inti dari sistem kurikulum sekolah yaitu membantu dalam
pembuatan penjadwalan mata pelajaran sekolah yang dapat diproses tidak lebih lama
dari 10 menit. Administrator hanya akan memasukkan kondisi dari masing-masing
guru yang akan mengajar baik itu dalam 1 minggu seorang guru dapat mengajar berapa
jam, selain itu dapat juga melakukan pemesanan tempat dan penempatan hari libur
masing-masing guru dalam 1 minggu masa mengajar. Setelah semua kondisi
dimasukkan, sistem akan memproses semua data tersebut sehingga menghasilkan
jadwal yang optimal dan dapat langsung dipakai karena sistem akan mendeteksi
sehingga tidak akan ada jadwal yang bertumpukan satu dengan yang lainnya.
Setelah semua kondisi dimasukkan, sistem akan memproses semua data
tersebut sehingga menghasilkan jadwal yang optimal dan dapat langsung dipakai
karena sistem akan mendeteksi sehingga tidak akan ada jadwal yang bertumpukan satu
dengan yang lainnya. Setelah permasalahan penjadwalan dapat ditangani dengan baik,
hal yang tidak kalah pentingnya adalah memasukkan data siswa.
Program SISKO telah menyediakan fasilitas untuk penanganan penilaian
siswa yang secara langsung memasukkan nilai ke dalam raport dan siap dicetak. Untuk
sistem penilaian siswa, yang dapat melakukan pengisian hanya Guru yang mengajar
mata pelajaran. Sistem penilaian telah disesuaikan dengan KBK sehingga masingmasing guru dapat memasukkan deskripsi narasi dari mata pelajaran. Untuk
menampilkan data penilaian dapat disesuaikan kembali dengan kebijaksanaan dari
masing-masing lembaga pendidikan apakah ingin menampilkan data nilai akhir siswa
maupun menampilkan data nilai siswa setiap kali mengadakan test ataupun tugas
tertentu.
Selain Modul untuk penjadwalan dan Modul Penilaian siswa, SISKO juga
memberikan fasilitas untuk bagian administrasi keuangan sekolah dalam hal
pembayaran SPP siswa. Bagian administrasi dapat langsung mengecek siapa siswa
yang mempunyai tunggakan SPP dan untuk detail histori pembayaran SPP dari
masing-masing siswa dapat dicetak seperti mencetak buku tabungan di bank sehingga
mempermudah pekerjaan pihak administrasi keuangan. Administrasi keuangan dapat
langsung melakukan pengaturan data pembayaran masing-masing siswa sesuai
dengan kebutuhan dan dapat diubah sewaktu-waktu apabila ada kenaikan pembayaran SPP. Apabila siswa tersebut akan melakukan pembayaran, petugas dapat langsung
memasukkan data. Hal sama juga dapat dilakukan untuk Data pembayaran
Sumbangan Sukarela dan Tabungan Karyawisata.`;

// ==========================================
// FUNGSI-FUNGSI UTAMA
// ==========================================

// a. Pencarian kata
function searchWord(text, keyword) {
  const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

// b. Penggantian kata
function replaceWord(text, wordLama, wordBaru) {
  const regex = new RegExp(`\\b${wordLama}\\b`, 'gi');
  return text.replace(regex, wordBaru);
}

// c. Pengurutan kata berdasarkan abjad
function sortWords(text) {
  const words = text.split(/\s+/);
  const cleaned = words.map(w => w.replace(/[^a-zA-Z]/g, '').toLowerCase());
  const filtered = cleaned.filter(w => w.length > 0);
  const unique = [...new Set(filtered)];
  return unique.sort((a, b) => a.localeCompare(b));
}

// ==========================================
// MENU INTERAKTIF
// ==========================================

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function tampilkanMenu() {
  console.log('\n==============================');
  console.log('  PROGRAM MANIPULASI STRING   ');
  console.log('==============================');
  console.log('1. Pencarian Kata');
  console.log('2. Penggantian Kata');
  console.log('3. Pengurutan Kata (A-Z)');
  console.log('4. Keluar');
  console.log('==============================');
  rl.question('Pilih menu (1-4): ', handleMenu);
}

function handleMenu(pilihan) {
  switch (pilihan.trim()) {
    case '1':
      menuCariKata();
      break;
    case '2':
      menuGantiKata();
      break;
    case '3':
      menuUrutKata();
      break;
    case '4':
      console.log('\nTerima kasih! Program selesai.\n');
      rl.close();
      break;
    default:
      console.log('\nPilihan tidak valid, coba lagi.');
      tampilkanMenu();
  }
}

// Menu 1: Pencarian Kata
function menuCariKata() {
  console.log('\n--- PENCARIAN KATA ---');
  rl.question('Masukkan kata yang dicari: ', (keyword) => {
    if (!keyword.trim()) {
      console.log('Kata tidak boleh kosong!');
    } else {
      const jumlah = searchWord(artikel, keyword.trim());
      if (jumlah === 0) {
        console.log(`\nKata "${keyword}" tidak ditemukan dalam artikel.`);
      } else {
        console.log(`\nKata "${keyword}" ditemukan sebanyak ${jumlah} kali.`);
      }
    }
    tampilkanMenu();
  });
}

// Menu 2: Penggantian Kata
function menuGantiKata() {
  console.log('\n--- PENGGANTIAN KATA ---');
  rl.question('Masukkan kata yang ingin diganti: ', (wordLama) => {
    if (!wordLama.trim()) {
      console.log('Kata tidak boleh kosong!');
      tampilkanMenu();
      return;
    }
    rl.question(`Ganti "${wordLama}" dengan: `, (wordBaru) => {
      if (!wordBaru.trim()) {
        console.log('Kata pengganti tidak boleh kosong!');
        tampilkanMenu();
        return;
      }

      const jumlahSebelum = searchWord(artikel, wordLama.trim());
      if (jumlahSebelum === 0) {
        console.log(`\nKata "${wordLama}" tidak ditemukan dalam artikel.`);
      } else {
        const hasilArtikel = replaceWord(artikel, wordLama.trim(), wordBaru.trim());
        console.log(`\nBerhasil mengganti "${wordLama}" dengan "${wordBaru}" sebanyak ${jumlahSebelum} kali.`);
        console.log('\n--- ARTIKEL SETELAH PENGGANTIAN ---\n');
        console.log(hasilArtikel);
      }

      tampilkanMenu();
    });
  });
}

// Menu 3: Pengurutan Kata
function menuUrutKata() {
  console.log('\n--- PENGURUTAN KATA (A-Z) ---');
  const daftarKata = sortWords(artikel);
  console.log(`\nTotal kata unik: ${daftarKata.length} kata\n`);
  console.log('Daftar kata terurut:\n');
  daftarKata.forEach((kata, index) => {
    process.stdout.write(`${kata}  `);
    if ((index + 1) % 8 === 0) process.stdout.write('\n');
  });
  console.log('\n');
  tampilkanMenu();
}

// Jalankan program
tampilkanMenu();
