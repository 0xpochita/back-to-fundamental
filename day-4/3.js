// DAY 4 - SOAL 3: MAINKAN DI KERTAS, LALU JALANKAN
// Jalankan: node day-4/3.js
//
// Kali ini petugas BERTANYA dulu ke laci, baru memasukkan barangnya.
// Isi tabel ini di kertas untuk nums = [3, 1, 3]:
//
//   i | nums[i] | isi laci sebelum | laci.has(nums[i]) ? | isi laci sesudah
//   0 |         |                  |                     |
//   1 |         |                  |                     |
//   2 |         |                  |                     |
//
// Pertanyaan:
//   a) apa saja yang tercetak?
//   b) apa yang terjadi kalau urutannya dibalik: add dulu, baru has?

let nums = [3, 1, 3];
let laci = new Set();

for (let i = 0; i < nums.length; i++) {
  console.log(laci.has(nums[i]));
  laci.add(nums[i]);
}
