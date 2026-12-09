let age = Math.floor(Math.random() * 99) + 1;
const holiday = false;

let discont = (age <= 6 || age >= 65) && !holiday ? "discount" : "no discount";
console.log(holiday);
console.log(age);
console.log(discont);
