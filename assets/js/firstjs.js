console.log("Hey");
//window.alert("you are going on the deepend");

//comment
/* comments
multi line*/
//document.getElementById("myP").textContent = "Hey";

//varibles
let x;
x = 100;
let price = 10.0;
let age = 6;
let email = "jjbrownwash@gmail.com";

console.log(price);
//must use backticks (by escape) to use varibles.
console.log(`you are ${age} years old`);
console.log(`your email: ${email}`);

//web VAribles
let fullName = "Jeremiah Washington";
age = 21;
let school = true;

document.getElementById("myP1").textContent = fullName;
document.getElementById("myP2").textContent = age;
document.getElementById("myP3").textContent = `Are you a ${school}`;
let count = 0;

let counter = document.getElementById("counter");
let btn = document.getElementById("btn");

btn.onclick = function () {
  count++;
  counter.textContent = count;
};
//--------------------------------------------------------------
//number 0-1
let random = Math.random();
//number 1-6 the plus 1 is to make it 1-6 instead of 0-5
let random2 = Math.floor(Math.random() * 6) + 1;
// how to set min and max range for random number
const min = 25;
const max = 99;
let random3 = Math.floor(Math.random() * (max - min)) + min;

console.log(random);
console.log(random2);

console.log(random3);
//-----------------------------
//random number generator
const mybutton = document.getElementById("btn1");
const myLabel = document.getElementById("overall");
let randomNum;

mybutton.onclick = function () {
  randomNum = Math.floor(Math.random() * (max - min)) + min;
  myLabel.textContent = randomNum;
};
//----------------------------------------------

//let age = 25;
const button11 = document.getElementById("btn2");
const myLabel1 = document.getElementById("ovr");
const subresult = document.getElementById("subResult");
let randomNum1;

button11.onclick = function () {
  randomNum1 = Math.floor(Math.random() * (max - min)) + min;
  myLabel1.textContent = randomNum1;
  if (randomNum1 >= 88) {
    subresult.textContent = `You are a ${randomNum1} SuperStar`;
  } else if (randomNum1 >= 80) {
    subresult.textContent = `You are a ${randomNum1} Allstar`;
  } else {
    subresult.textContent = `You are a ${randomNum1} Flight React`;
  }
};

//----------------------------------------------------------------------
//teranry operator
let age1 = 55;
let result = age1 >= 18 ? "You are an adult" : "You are not an adult";
console.log(result);

let purchaseAmount = 125;
let discont =
  purchaseAmount >= 100 ? "you get a 10% discont" : "You get nto discount";

console.log(discont);

//--------------------------------------------------------
