// DAY 3 - SOAL 4: TULIS SENDIRI (ada atau tidak?)
// Jalankan: node day-3/4.js
//
// true = benar / ada, false = salah / tidak ada. Ditulis tanpa tanda kutip.
//
// Tugas: keluarkan true kalau angka yang dicari ADA di dalam nums.
//        Keluarkan false kalau TIDAK ADA.
//
// Pikirkan dulu di kertas: kapan petugas baru boleh yakin bilang "tidak ada"?

function adaAngka(nums, dicari) {
  // tulis kodemu di sini

}


// ===== PENGECEK OTOMATIS (jangan diubah, tidak perlu dipahami dulu) =====
function cek(nama, hasil, harusnya) {
  const benar = JSON.stringify(hasil) === JSON.stringify(harusnya);
  console.log((benar ? "✅ " : "❌ ") + nama + " | hasilmu:", hasil, "| harusnya:", harusnya);
}

cek("cari 4 di [4, 9, 2]", adaAngka([4, 9, 2], 4), true);
cek("cari 2 di [4, 9, 2]", adaAngka([4, 9, 2], 2), true);
cek("cari 5 di [4, 9, 2]", adaAngka([4, 9, 2], 5), false);
cek("cari 1 di []", adaAngka([], 1), false);
