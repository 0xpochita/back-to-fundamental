// DAY 6 - SOAL 2: TEBAK (isi laci diganti)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-6/2.js
//
// Kalau labelnya sudah ada, set akan MENGGANTI isi lamanya.
//
// Pertanyaan: apa yang tercetak di setiap baris?

let lemari = new Map();

lemari.set("a", 1);
lemari.set("b", 1);
lemari.set("a", lemari.get("a") + 1);

console.log(lemari.get("a"));
console.log(lemari.get("b"));
console.log(lemari.size);
