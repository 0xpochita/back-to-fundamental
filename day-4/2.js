// DAY 4 - SOAL 2: TEBAK (barang kembar)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-4/2.js
//
// Gambar lacinya di kertas, lalu masukkan barangnya satu per satu.
//
// Pertanyaan: apa yang tercetak di setiap baris?

let nums = [6, 6, 2, 6, 9, 2];
let laci = new Set();

for (let i = 0; i < nums.length; i++) {
  laci.add(nums[i]);
}

console.log(nums.length);
console.log(laci.size);
