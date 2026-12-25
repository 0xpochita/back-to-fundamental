// DAY 7 - NEETCODE: VALID ANAGRAM (Easy)
// Link: https://neetcode.io/problems/is-anagram/question
// Jalankan: node day-7/1-valid-anagram.js
//
// Tugas: keluarkan true kalau s dan t memakai huruf yang sama persis,
//        dengan jumlah yang sama juga. Urutannya boleh berbeda.
//
// Contoh:
//   "racecar" dan "carrace" -> true
//   "jar" dan "jam"         -> false
//
// Sebelum menulis kode, jawab di kertas:
//   1. Kalau panjang kedua kata berbeda, apa jawabannya?
//   2. Apa yang perlu dicatat dari setiap kata?
//
// Macet? Bilang "petunjuk" ke Agent GASING.

function isAnagram(s, t) {
  // tulis kodemu di sini

}


// ===== PENGECEK OTOMATIS (jangan diubah, tidak perlu dipahami dulu) =====
function cek(nama, hasil, harusnya) {
  const benar = JSON.stringify(hasil) === JSON.stringify(harusnya);
  console.log((benar ? "✅ " : "❌ ") + nama + " | hasilmu:", hasil, "| harusnya:", harusnya);
}

cek('"racecar", "carrace"', isAnagram("racecar", "carrace"), true);
cek('"jar", "jam"', isAnagram("jar", "jam"), false);
cek('"x", "x"', isAnagram("x", "x"), true);
cek('"aab", "abb"', isAnagram("aab", "abb"), false);
cek('"ab", "abc"', isAnagram("ab", "abc"), false);
