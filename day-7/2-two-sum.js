// DAY 7 - NEETCODE: TWO SUM (Easy)
// Link: https://neetcode.io/problems/two-integer-sum/question
// Jalankan: node day-7/2-two-sum.js
//
// Tugas: cari DUA loker berbeda yang isinya kalau dijumlahkan = target.
//        Keluarkan NOMOR kedua loker itu (bukan isinya), nomor kecil dulu.
//        Pasti ada tepat satu jawaban.
//
// Contoh:
//   nums = [3, 4, 5, 6], target = 7  -> [0, 1]   karena 3 + 4 = 7
//   nums = [4, 5, 6],    target = 10 -> [0, 2]   karena 4 + 6 = 10
//
// Sebelum menulis kode, jawab di kertas:
//   1. Kalau kamu memegang angka 3 dan target 7, angka berapa yang kamu cari?
//   2. Apa saja yang perlu diingat dari loker yang sudah dibuka?
//
// Macet? Bilang "petunjuk" ke Agent GASING.

function twoSum(nums, target) {
  // tulis kodemu di sini

}


// ===== PENGECEK OTOMATIS (jangan diubah, tidak perlu dipahami dulu) =====
function cek(nama, hasil, harusnya) {
  const benar = JSON.stringify(hasil) === JSON.stringify(harusnya);
  console.log((benar ? "✅ " : "❌ ") + nama + " | hasilmu:", hasil, "| harusnya:", harusnya);
}

cek("[3, 4, 5, 6], target 7", twoSum([3, 4, 5, 6], 7), [0, 1]);
cek("[4, 5, 6], target 10", twoSum([4, 5, 6], 10), [0, 2]);
cek("[5, 5], target 10", twoSum([5, 5], 10), [0, 1]);
cek("[1, 8, 3, 2], target 5", twoSum([1, 8, 3, 2], 5), [2, 3]);
