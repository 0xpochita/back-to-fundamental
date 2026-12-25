// DAY 4 - SOAL 1: TEBAK (kenalan dengan Set)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-4/1.js
//
// Alat peraga: LACI ANTI-KEMBAR. Barang yang sama hanya disimpan satu kali.
//   let laci = new Set();   -> siapkan laci kosong
//   laci.add(5)             -> masukkan 5
//   laci.has(5)             -> "ada 5 di laci?" jawabannya true atau false
//   laci.size               -> banyaknya barang di laci (tanpa kurung)
//
// Pertanyaan: apa yang tercetak di setiap baris?

let laci = new Set();

laci.add(5);
laci.add(8);

console.log(laci.has(5));
console.log(laci.has(3));
console.log(laci.size);
