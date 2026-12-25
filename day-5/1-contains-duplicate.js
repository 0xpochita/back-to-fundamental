// DAY 5 - SOAL NEETCODE PERTAMAMU: CONTAINS DUPLICATE (Easy)
// Link: https://neetcode.io/problems/duplicate-integer/question
// Jalankan: node day-5/1-contains-duplicate.js
//
// Tugas: keluarkan true kalau ada angka yang muncul LEBIH DARI SATU KALI di nums.
//        Keluarkan false kalau semua angkanya berbeda.
//
// Contoh:
//   [1, 2, 3, 3] -> true
//   [1, 2, 3, 4] -> false
//
// Sebelum menulis kode, jawab di kertas:
//   1. Kalau kamu petugasnya, apa yang perlu kamu INGAT saat membuka loker berikutnya?
//   2. Kapan kamu sudah boleh berhenti dan bilang true?
//   3. Kapan kamu baru boleh bilang false?
//
// Macet? Jangan buka video dulu. Bilang "petunjuk" ke Agent GASING.
// Sudah ✅ semua? Salin ISI function-nya ke NeetCode (pilih bahasa JavaScript).
// Biarkan nama function dari NeetCode apa adanya.

function hasDuplicate(nums) {
  // tulis kodemu di sini

}


// ===== PENGECEK OTOMATIS (jangan diubah, tidak perlu dipahami dulu) =====
function cek(nama, hasil, harusnya) {
  const benar = JSON.stringify(hasil) === JSON.stringify(harusnya);
  console.log((benar ? "✅ " : "❌ ") + nama + " | hasilmu:", hasil, "| harusnya:", harusnya);
}

cek("[1, 2, 3, 3]", hasDuplicate([1, 2, 3, 3]), true);
cek("[1, 2, 3, 4]", hasDuplicate([1, 2, 3, 4]), false);
cek("[7, 1, 7]", hasDuplicate([7, 1, 7]), true);
cek("[5]", hasDuplicate([5]), false);
cek("[]", hasDuplicate([]), false);
