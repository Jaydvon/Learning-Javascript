//console.log("Hello World");

const now = new Date();
const hours = now.getHours();
let name = "Jeremiah";

let randomnum = Math.floor(Math.random() * 24);

console.log(randomnum);

let morning =
  randomnum >= 6 && randomnum < 12 //conditioon
    ? `Good Morning ${name}` //if true
    : randomnum >= 13 && randomnum <= 17 //if else condition
      ? `Good Afternoon ${name}` //if true
      : `Good night ${name}`; //else condition

//--another goo way of doing if statements
//morning = hours >= 13 && hours < 17 && "Good afternoon";

console.log(morning);
