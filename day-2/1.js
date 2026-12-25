// DAY 2 - SOAL 1: TEBAK (kenalan dengan if)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-2/1.js
//
// Alat peraga: SATPAM di depan pintu.
//   if (syarat) { ... }   -> syarat benar (true): boleh masuk, isi { } dijalankan
//   else { ... }          -> syarat salah (false): lewat pintu sebelah
//
// Tanda pembanding:
//   ===  sama dengan          !==  tidak sama dengan
//   >    lebih besar          <    lebih kecil
//
// Hati-hati: satu tanda = artinya MENYIMPAN, tiga tanda === artinya MEMBANDINGKAN.
//
// Pertanyaan: apa yang tercetak?

let umur = 15;

if (umur > 17) {
  console.log("boleh masuk");
} else {
  console.log("belum boleh");
}

if (umur === 15) {
  console.log("umurnya pas 15");
}
