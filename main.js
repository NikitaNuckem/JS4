let number = prompt("Введите число");

for (let i = 1; i <= number; i++) {
    if (i == 1) {
    console.log(i + " banana");
 } else {
    console.log(i + " bananas");
 }
}


let xNumber = prompt("Введите число");
let sum = 0;

for (let n = 1; n <= xNumber; n++) {
   if (n % 2 == 0) {
     sum = sum + n;
 }
}
console.log(sum);


let numNumber = prompt("Введите число");
let degree = prompt("Введите степень");

let res = 1;

for (let s = 1; s <= degree; s++) {
  res = res * numNumber;
}
console.log(res);
alert(res);