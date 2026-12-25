// DAY 3 - SOAL 1: TEBAK (kenalan dengan function)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-3/1.js
//
// Alat peraga: MESIN JUS.
//   buah masuk  ->  [ mesin bekerja ]  ->  jus keluar
//
//   function namaMesin(bahan) {
//     return hasil;              // return = hasil yang KELUAR dari mesin
//   }
//
// Membuat mesin belum menyalakannya. Menyalakannya pakai ( ): namaMesin(5)
//
// Pertanyaan: apa yang tercetak di setiap baris?

function kaliDua(angka) {
  return angka * 2;
}

console.log(kaliDua(5));
console.log(kaliDua(10));
console.log(kaliDua(kaliDua(3)));
