// DAY 3 - SOAL 3: TULIS SENDIRI (mesin penjumlah)
// Jalankan: node day-3/3.js
//
// Tugas: isi mesin ini supaya mengeluarkan TOTAL semua isi nums.
// Kamu sudah pernah membuat isinya di day-1/5.js. Sekarang bungkus jadi mesin.
//
// Ingat: pakai return, bukan console.log.

function total(nums) {
  // tulis kodemu di sini

}


// ===== PENGECEK OTOMATIS (jangan diubah, tidak perlu dipahami dulu) =====
function cek(nama, hasil, harusnya) {
  const benar = JSON.stringify(hasil) === JSON.stringify(harusnya);
  console.log((benar ? "✅ " : "❌ ") + nama + " | hasilmu:", hasil, "| harusnya:", harusnya);
}

cek("total([4, 9, 2, 7])", total([4, 9, 2, 7]), 22);
cek("total([10])", total([10]), 10);
cek("total([])", total([]), 0);
