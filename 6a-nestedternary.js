//console.log("Hello World");

const now = new Date();
const hours = now.getHours();
let name = "Jeremiah";

let randomnum = Math.floor(Math.random() * 24);

console.log(randomnum);

let morning =
  randomnum >= 6 && randomnum < 12
    ? `Good Morning ${name}`
    : randomnum >= 13 && randomnum <= 17
      ? `Good Afternoon ${name}`
      : `Good night ${name}`;

//morning = hours >= 13 && hours < 17 && "Good afternoon";
//console.log(afternoon);
console.log(morning);
