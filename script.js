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


//array
var data = [10, 34.52, "hello", true]
for(var i = 0; i < data.length; i++){
    console.log(data[i]);
}

data.push(40);      //add data at last
console.log(data);    

data.pop();     //no parameters         delete data at last
console.log(data);

data.shift();          //no parameters        delete data at first
console.log(data);

data.unshift(1);         //add data at first
console.log(data);

var data1 = [10, 20, 30];
var data2 = [40, 50, 60];
var newData = [100, ...data1, 200, ...data2];
console.log(newData); 


//JSON
var userdata = [
    {
        id : 1,
        name : "Anu",
        age : 23,
        techstack : ["html","css","sql","javascript"]
    },
    {
        id : 2,
        name : "Anusha",
        age : 24,
        techstack : ["C","Python","Java"]
    }
]
console.log(userdata);
console.log(userdata[0]);
console.log(userdata[0].name);


//Functions
add(3, 5)   //prints -2 bcz all function will go on starting in a file then mathod call will happen overriden method only works
function add(a, b){
    console.log(a + b);         
}
add(3, 5)                      //prints -2 only 

function add(a, b){            
    console.log(a - b);        
}
add(3, 5)                      //prints -2 only 


//
function add(a, b){            //Function declaration 
    console.log(a - b);         
}
add(3,5);

const myFun1 = function add(a, b){   //or function (a, b){ //no need of name thia called Anonymous function 
    console.log(a + b);         //function expression
}
myFun1(3,5);

const myFun2 = (a, b) => {   //arrow function
    return a+b;    //or console.log(a + b);
}
console.log(myFun2(3,5));

const myFun3 = (a, b) => a+b;    //arrow function with bullet short
console.log(myFun3(3,5));

