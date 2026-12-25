// DAY 3 - SOAL 2: TEBAK (return = selesai)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-3/2.js
//
// Aturan mesin: begitu bertemu return, mesin LANGSUNG BERHENTI.
// Sisa loop dan sisa baris di bawahnya tidak dijalankan lagi.
//
// Pertanyaan:
//   a) apa yang tercetak?
//   b) loker nomor berapa saja yang sempat dibuka pada percobaan pertama?

function cariBesar(nums) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 5) {
      return nums[i];
    }
  }
  return "tidak ada";
}

console.log(cariBesar([2, 8, 9]));
console.log(cariBesar([1, 2, 3]));
