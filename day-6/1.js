// DAY 6 - SOAL 1: TEBAK (kenalan dengan Map)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-6/1.js
//
// Alat peraga: LACI BERLABEL. Setiap laci punya label (kunci) dan isi (nilai).
//   let lemari = new Map();
//   lemari.set("apel", 3)   -> laci berlabel "apel" diisi 3
//   lemari.get("apel")      -> buka laci "apel", keluar isinya
//   lemari.has("apel")      -> "ada laci berlabel apel?" true atau false
//
// Beda dengan Set: Set hanya ingat ADA atau TIDAK. Map juga ingat ISINYA.
//
// Pertanyaan: apa yang tercetak di setiap baris?

let lemari = new Map();

lemari.set("apel", 3);
lemari.set("jeruk", 10);

console.log(lemari.get("jeruk"));
console.log(lemari.has("mangga"));
console.log(lemari.get("mangga"));
