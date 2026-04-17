// Shart Operatorlari

// If else, else if, else
// Ternary ? "" | ""
//  Switch

// If

const age = 25;

if (age > 20) {
  console.log("uznove.uz saytiga hush kelibsiz 😊");
}

const mehmonlar = ["Azizbek", "Lazizbek", "Asror"];

if (mehmonlar.length > 3) {
  console.log("Yetarlicha mehmonlar mavjud 👌");
}

const parol = "pass";

if (parol.length >= 8) {
  console.log("Sizning parolingiz yetarlicha kuchli 🦾");
}

// else

const parol = "password123";

if (true) {
  console.log("Sizning parolingiz yetarlicha kuchli 🦾");
} else {
  console.log("Sizning parolingiz yetarlicha kuchli emas  🏴‍☠️");
}

// 🔹 1. if — “agar” degani

// 👉 Ma’nosi: Agar shart to‘g‘ri bo‘lsa — kod ishlaydi

// 📌 Misol:
let yosh = 18;

if (yosh >= 18) {
  console.log("Siz voyaga yetgansiz");
}

let son = 1;

if (son > 0) {
  son = son + 1;
  console.log(son);
} else {
  console.log(son);
}

// 🧠 Izoh:
// yosh >= 18 → shart
// Agar TRUE bo‘lsa → ichidagi kod ishlaydi
// FALSE bo‘lsa → hech narsa bo‘lmaydi
// 🔹 2. if + else — “agar / aks holda”

// 👉 Ma’nosi:
// Agar shart to‘g‘ri bo‘lsa — birinchi blok, bo‘lmasa — ikkinchi blok ishlaydi

// 📌 Misol:
// let yosh = 16;

// if (yosh >= 18) {
//   console.log("Voyaga yetgan");
// } else {
//   console.log("Voyaga yetmagan");
// }
// 🧠 Izoh:
// yosh 16 → shart FALSE
// else ishlaydi
// Natija: "Voyaga yetmagan"
// 🔹 3. else if — bir nechta shart tekshirish

// 👉 Ma’nosi:
// Bir nechta variant bo‘lsa ishlatiladi

// 📌 Misol:
// let baho = 85;

// if (baho >= 90) {
//   console.log("A'lo");
// } else if (baho >= 70) {
//   console.log("Yaxshi");
// } else if (baho >= 50) {
//   console.log("Qoniqarli");
// } else {
//   console.log("Yomon");
// }
// 🧠 Izoh:
// baho = 85
// 90 emas ❌
// 70 dan katta ✅ → shu yerda to‘xtaydi
// Natija: "Yaxshi"
// 🔥 Muhim qoida (eng muhim joyi)

// 👉 else if lar yuqoridan pastga tekshiriladi

// 👉 Birinchi TRUE topilganda — qolganlari tekshirilmaydi

// 🔹 4. Real hayotga o‘xshatish

// Tasavvur qil:

// let pul = 10000;

// if (pul >= 100000) {
//   console.log("Restoranga boramiz");
// } else if (pul >= 50000) {
//   console.log("Kafega boramiz");
// } else {
//   console.log("Uyda ovqat yeymiz");
// }
// 🧠 Izoh:
// pul = 10000
// 100000 emas ❌
// 50000 emas ❌
// else ishlaydi → "Uyda ovqat yeymiz"
// 🔹 5. Qisqa xulosa
// Operator	Ma’nosi
// if	Agar
// else	Aks holda
// else if	Yana boshqa shart
// 🔥 Bonus (ko‘p odam xato qiladigan joy)

// ❌ noto‘g‘ri:

// if (baho >= 50) {
//   console.log("Qoniqarli");
// } else if (baho >= 70) {
//   console.log("Yaxshi");
// }

// 👉 Nima bo‘ladi?

// baho = 80
// 50 dan katta → darrov kiradi ❌
// 70 tekshirilmaydi

// ✅ to‘g‘ri:

// if (baho >= 70) {
//   console.log("Yaxshi");
// } else if (baho >= 50) {
//   console.log("Qoniqarli");
// }

// ----------------------------------------------

// ✅ if1
// let son = Number(prompt("Son kiriting:"));

// if (son > 0) {
//   son = son + 1;
// }

// console.log(son);

// 🧠 Musbat bo‘lsa +1, bo‘lmasa o‘zgarmaydi

// ✅ if2
// let son = Number(prompt("Son kiriting:"));

// if (son > 0) {
//   son = son + 1;
// } else {
//   son = son - 2;
// }

// console.log(son);

// 🧠 Musbat → +1, aks holda → -2

// ✅ if3
// let son = Number(prompt("Son kiriting:"));

// if (son > 0) {
//   son = son + 1;
// } else if (son < 0) {
//   son = son - 2;
// } else {
//   son = 10;
// }

// console.log(son);

// 🧠

// musbat → +1
// manfiy → -2
// 0 → 10
// ✅ if4
// let a = Number(prompt("a:"));
// let b = Number(prompt("b:"));
// let c = Number(prompt("c:"));

// let count = 0;

// if (a > 0) count++;
// if (b > 0) count++;
// if (c > 0) count++;

// console.log(count);

// 🧠 nechta musbat borligini sanaydi

// ✅ if5
// let a = Number(prompt("a:"));
// let b = Number(prompt("b:"));
// let c = Number(prompt("c:"));

// let musbat = 0;
// let manfiy = 0;

// if (a > 0) musbat++;
// if (a < 0) manfiy++;

// if (b > 0) musbat++;
// if (b < 0) manfiy++;

// if (c > 0) musbat++;
// if (c < 0) manfiy++;

// console.log("Musbat:", musbat);
// console.log("Manfiy:", manfiy);
// ✅ if6
// let a = Number(prompt("a:"));
// let b = Number(prompt("b:"));

// if (a > b) {
//   console.log(a);
// } else {
//   console.log(b);
// }

// 🧠 kattasini chiqaradi

// ✅ if7
// let a = Number(prompt("a:"));
// let b = Number(prompt("b:"));

// if (a < b) {
//   console.log(a);
// } else {
//   console.log(b);
// }

// 🧠 kichigini chiqaradi

// ✅ if8
// let a = Number(prompt("a:"));
// let b = Number(prompt("b:"));

// if (a > b) {
//   console.log(a, b);
// } else {
//   console.log(b, a);
// }

// 🧠 avval katta, keyin kichik

// ✅ if9
// let a = Number(prompt("a:"));
// let b = Number(prompt("b:"));

// if (a > b) {
//   let temp = a;
//   a = b;
//   b = temp;
// }

// console.log("a:", a);
// console.log("b:", b);

// 🧠 a kichik, b katta qilib joyini almashtiradi

// ✅ if10
// let a = Number(prompt("a:"));
// let b = Number(prompt("b:"));

// if (a !== b) {
//   let yigindi = a + b;
//   a = yigindi;
//   b = yigindi;
// } else {
//   a = 0;
//   b = 0;
// }

// console.log("a:", a);
// console.log("b:", b);

// 🧠

// teng emas → yig‘indiga teng bo‘ladi
// teng → 0 bo‘ladi
