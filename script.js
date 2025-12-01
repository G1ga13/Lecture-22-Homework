// number 1

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

numbers.forEach((element) => {
  console.log((element *= element));
});

// number 2

let fruits = ["apple", "pineapple", "orange", "kiwi", "watermelon"];

fruits.forEach((element) => {
  console.log(element);
});

// number 3

let Nums = [1, 2, 3, 4, 5, 6, 7, 8, , 9, 10];
let final = 0;

Nums.forEach((element) => {
  final = final + element;
});

console.log(final);

// number 4

let students = ["Giga", "Cxondia", "Sandro", "Mariami", "Soso", "Nika"];

students.forEach((element, index) => {
  console.log(`${element} არის ${index + 1} ადგილზე `);
});

// number 5

let oddNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

oddNumbers.forEach((element) => {
  if (element % 2 === 0) {
    console.log(element);
  }
});

// number 6

let mapNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let newMapNumbers = mapNumbers.map((element) => {
  return (element *= element);
});

console.log(newMapNumbers);

// number 7

let names = ["Giga", "Levani", "MALXAZA", "Jemala"];

let newNames = names.map((element) => {
  return element.toLowerCase(element);
});

console.log(newNames);

// number 8

let addNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let newAddNums = addNums.map((element) => {
  return element + 10;
});

console.log(newAddNums);

// number 9

let scores = [
  { student: "Giga", score: 100 },
  { student: "Nika", score: 88 },
  { student: "Mate", score: 32 },
  { student: "iuzgari", score: 100 },
  { student: "gio", score: 98 },
];

let newStudents = scores.map((element) => {
  return element.student;
});

console.log(newStudents);

// number 10

let mapNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let newMapNums = mapNums.map((element) => {
  if (element % 2 === 0) {
    console.log(element * 2);
  } else console.log(element);
});

// number 11

let onlyNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

newOnlyNumbers = onlyNumbers.filter((element) => {
  return element % 2 === 0;
});

console.log(newOnlyNumbers);

// number 12

let filterNames = ["Giga", "Nikolozi", "Tia", "Rusa", "Malxazi"];

let newFilterNames = filterNames.filter((element) => {
  return element.length > 5;
});

console.log(newFilterNames);

// number 13

let filterNumbers = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];

let newFilterNumbers = filterNumbers.filter((element) => {
  return element >= 0;
});

console.log(newFilterNumbers);

// number 14

let products = [
  { product: "cake", cost: 100 },
  { product: "candy", cost: 90 },
  { product: "pineapple", cost: 120 },
  { product: "gun", cost: 60 },
  { product: "rose", cost: 230 },
];

let newProducts = products.filter((element) => {
  return element.cost > 100;
});

console.log(newProducts);

// შეკითხვა: მხოლოდ filter ფუნქციით როგორ დავაბრუნო მხოლოდ პროდუქტის სახელი

// number 15

let filterNums = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

let newFilterNums = filterNums.filter((element) => {
  return element > 50;
});

console.log(newFilterNums);

// number 16

let index = 0;

while (index < 10) {
  index++;
  console.log(index);
}

console.log("!! BREAK !!");

// number 17

let whileNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let j = 0;
let finalNum = 0;

while (j < whileNums.length) {
  finalNum = finalNum + whileNums[j];
  j++;
}
console.log(finalNum);

console.log("!! BREAK !!");

// number 18

let only = 0;

while (only < 20) {
  only = only + 2;
  console.log(only);
}

// შეკითხვა: ცვლადი 1-დან 20მდე +2-ით როგორ ავიდე

console.log("!! BREAK !!");

// number 19

let opposite = 21;

while (opposite > 10) {
  opposite--;
  console.log(opposite);
}

// number 20
let i = 0;
let array = [
  { name: "Giga", age: 22, gender: "male" },
  { name: "Rusa", age: 23, gender: "female" },
  { name: "Gio", age: 14, gender: "male" },
  { name: "Dato", age: 53, gender: "male" },
  { name: "Tia", age: 47, gender: "female" },
  { name: "Anastasia", age: 5, gender: "female" },
];

while (i < array.length) {
  console.log(array[i].name);
  i++;
}
