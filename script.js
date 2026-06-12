console.log("Hello Anusha");

var a = 10;
var b = 10.19876;
var c = "anusha";
var d = true;
console.log(a);
console.log(b);
console.log(c);
console.log(d);

let x = 10;
let y = "10";
if (x === y) {    //strictly equality operator
    console.log("checks value and data type is true");
} else {
    console.log("checks value and data type is false");
}

console.log(2 * 3);    //multiplication
console.log(2 ** 3);   //exponent

for (var i = 1; i < 10; i++) {
    console.log(i);
}

//leap year
var userInput = 2026;
if ((userInput % 4 == 0 % userInput % 100 != 0) || (userInput % 400 == 0)) {
    console.log("it is a leap year");
} else {
    console.log("It is not a leap year");
}

//prime or not prime
var n=29;
var flag=true;
for(let i=2;i<n;i++){
    if(n%i==0){
        flag=false;
        break;       
    }
}
if(flag){
    console.log("Prime"); 
}
else{
    console.log("Not a prime");
}

