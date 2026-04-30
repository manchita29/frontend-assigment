//task 1 function to print and return melcome message
function welcome(name){
    console.log("welcome");
    
    return name;
}
console.log(welcome("welcome"));

//task 2 function to return multiplication table of given number using for annonymous function and store it in variable and call the variable to print the table
let sum="";
let happy=function (a){
        for(let i=1;i<=a;i++){
            sum+=a*i;
           
        }
         return sum;

}
console.log(happy(7));

//task 3 cretea nested function ghrand parent ,parent child grandchild && pass value to each other

function Grandparent(gparent) {
    function parent(pmoney) {
        function child(cmoney) {
            function grandchild(gcmoney) {
                console.log("grandparent money "+gparent);
                console.log("parent money "+pmoney);
                console.log("child money "+cmoney);
                console.log("grandchild money "+gcmoney);
            }
            grandchild(1000);
        }
        child(500); 

    }parent(2000);
    
}
Grandparent(5000);

//task 4create a Higher Order Function (HOF) in JavaScript — a function that accepts another function (callback) and performs an operation.
function performOperation(name,callback) {
    console.log("Inside main function " + name);
    return sayHello(name);
   
}

function sayHello(name) {
    console.log("Hello, " + name + " from callback function!");
    return name;
}

console.log(performOperation("Alice", sayHello));

// task 5 create a arrow fuction which return multiplication of two numbers
let multiply=(a,b)=>a*b;
console.log(multiply(5,6));