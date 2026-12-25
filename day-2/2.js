// DAY 2 - SOAL 2: TEBAK (if di dalam loop)
// Tulis tebakanmu di kertas DULU. Baru jalankan: node day-2/2.js
//
// Bantuan: buat tabel di kertas, lalu isi baris demi baris.
//   i | nums[i] | nums[i] > 5 ? | tercetak apa?
//
// Pertanyaan: apa saja yang tercetak?

let nums = [3, 8, 5, 10];

for (let i = 0; i < nums.length; i++) {
  if (nums[i] > 5) {
    console.log(nums[i]);
  }
}
