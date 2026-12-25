// DAY 6 - SOAL 3: TULIS SENDIRI (hitung huruf)
// Jalankan: node day-6/3.js
//
// Kata juga bisa dibuka seperti loker: "apa"[0] -> "a", dan "apa".length -> 3
//
// Tugas: keluarkan Map berisi jumlah kemunculan setiap huruf.
// Contoh: "apa" -> laci "a" isinya 2, laci "p" isinya 1
//
// Pikirkan di kertas: apa bedanya bertemu huruf yang BARU PERTAMA muncul
// dengan huruf yang SUDAH PERNAH muncul?

function hitungHuruf(kata) {
  let lemari = new Map();
  // tulis kodemu di sini

  return lemari;
}


// ===== PENGECEK OTOMATIS (jangan diubah, tidak perlu dipahami dulu) =====
function cek(nama, hasil, harusnya) {
  const benar = JSON.stringify(hasil) === JSON.stringify(harusnya);
  console.log((benar ? "✅ " : "❌ ") + nama + " | hasilmu:", hasil, "| harusnya:", harusnya);
}

cek('"apa", huruf a', hitungHuruf("apa").get("a"), 2);
cek('"apa", huruf p', hitungHuruf("apa").get("p"), 1);
cek('"kakak", huruf k', hitungHuruf("kakak").get("k"), 3);
cek('"kakak", banyaknya laci', hitungHuruf("kakak").size, 2);
