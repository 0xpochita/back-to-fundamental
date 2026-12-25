// DAY 4 - SOAL 4: TULIS SENDIRI (hitung yang berbeda)
// Jalankan: node day-4/4.js
//
// Tugas: keluarkan ada berapa angka BERBEDA di dalam nums.
// Contoh: [1, 1, 2] -> 2, karena yang berbeda hanya 1 dan 2.

function hitungBerbeda(nums) {
  // tulis kodemu di sini

}


// ===== PENGECEK OTOMATIS (jangan diubah, tidak perlu dipahami dulu) =====
function cek(nama, hasil, harusnya) {
  const benar = JSON.stringify(hasil) === JSON.stringify(harusnya);
  console.log((benar ? "✅ " : "❌ ") + nama + " | hasilmu:", hasil, "| harusnya:", harusnya);
}

cek("[1, 1, 2]", hitungBerbeda([1, 1, 2]), 2);
cek("[5, 5, 5, 5]", hitungBerbeda([5, 5, 5, 5]), 1);
cek("[1, 2, 3]", hitungBerbeda([1, 2, 3]), 3);
cek("[]", hitungBerbeda([]), 0);
