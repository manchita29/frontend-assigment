// console.log("Hello World");
// console.log(1+"7");
// console.log("10"+7);
// let a=30;
// let b="30";
// console.log(a!==b);
// console.log(0.1+0.2==0.3);
// console.log(0.1+0.2===0.3);
// console.log(0.5+0.2==0.7);
// console.log(0.5+0.2===0.7);
// console.log(0.2+0.5===0.7);
// console.log(true+80);
// console.log(null+40);
// console.log(undefined+50);
// console.log(false+60);
// console.log(true+undefined);
// console.log(10/0+8);
// console.log(typeof(NaN));
// console.log(false===NaN);
// let marks=50;
// switch (true) {
//     case marks>90:
//         console.log("excelent");
//         break;
//     case marks>=80:
//         console.log("very good");
//         break;
//     case marks>=70:
//         console.log("good");
//         break;
//     case marks>=35:
//         console.log("pass");
//         break;
//     default:
//         console.log("fail");
        
//         break;
// }
// let age=100;
// if(age>=18&&age<100){
//     console.log("eligible for vote");
    
// }
// else if(age<18){
//     console.log("not eligible for vote");
// }
// else{
//     console.log("does not exit");
// }

// function sum(a,b,c=8,...d){
//     // console.log(d[3]);
    
//     console.log(a+b+c);
//     console.log(d);
//     // return {a,b,c,d};
// }
// console.log(sum(10,20,45,6,7,88,56));

// const greet=function (a,b){
//     return a+b;

// }
// console.log(greet(23,78));
// debugger;
// function parent(pmoney) {
//     function child(cmoney) {
//         let total=pmoney+cmoney;
//         return total;
        
//     }
//     return child(8999);
// }
// console.log(parent(7899));

// debugger;
// function bank(bmoney) {
//     function rbi(Rmoney) {
//         console.log(bmoney+Rmoney);
         
    
//         function sbi(Smoney) {
//             let total=bmoney+Smoney;
//             return total;
//         }
//         return sbi(5000);
//     }
//     return rbi(4000);
// }
// console.log(bank(10000));

// function callback(name){
//     return name;
// }
// function hogherorder(name,callback){
//     return callback(name);
// }
// console.log(hogherorder("sathish",callback));
// function hign(name,back){//hogher order function
//     return back(name);
// }
// function back(name){//calback function
//     return name;
// }
// console.log(hign("sathish",back));

/*
a=`manchita
hapoou`;
console.log(a);
let b=20;
let c=23;
console.log(`the sum of two no is ${c+b}`);

function interpolation(name,age,city) {
    console.log(`name is ${name}, age is ${age} and lived in ${city}`);
    return (`${name} and ${age}`);
    
    
}
console.log(interpolation("happy",23,"hp"));


let user="abc@123";

// for(let i=0;i<user.length;i++){
//     console.log(user[i]);
// }
let sum="";
for(let i=user.length-1;i>=0;i--){
    sum+=user[i];
    console.log(user[i]);
}
console.log(sum);

// for(let char of user){
//     console.log(char);
    
// // }
*/
// let str="hello world";
// console.log(str.toLowerCase());
// console.log(str.toUpperCase());
// console.log(str.indexOf("o"));
// console.log(str.charAt(6));
// console.log(str.at(-5));
// let userdata=str.slice(5,-2

// );//retunr empty string because start index is greater than end index
// console.log(userdata);
// // let substring=str.substring(6,2);//if starting index is greater than end index then it will swap the index and return the string
// console.log(substring);
// console.log(userdata.concat(str));
// console.log(userdata.startsWith("sai"));
// let str1="pawan is a good bpy";
// console.log(str1.trim());
// console.log(userdata.endsWith("ld"));
// console.log(str1.replace("sathish"));
// console.log((str1.replaceAll("a","@")));
// let hap=str1.split("");
// console.log(hap);

// let arr=[1,3,5,4,6,4,7,8];
// // console.log(arr);
// let arr5=new Array(71,2,3,4,5,6);
// console.log(arr5);

// console.log(Array.isArray(arr5));
// console.log(arr5.push(10));
// console.log(arr5);

/*
let arr2=[1,2,3,4,5,6];
arr2.push(10);
console.log(arr2);
arr2.pop();
console.log(arr2);
arr2.unshift(0);//add element at the beginning of the array
console.log(arr2);
arr2.shift();//remove element from the beginning of the array
console.log(arr2);
arr2.splice(2,2,100);//add element at the specific index
console.log(arr2);
let arr=["happy",23,"hp"];
let arrString=arr.join("");
console.log(arrString);
console.log(arr.toString());

let sp="happpy";
let sp1=sp.split("");
console.log(sp1);
let ap2=sp1.reverse().join("");
console.log(ap2);

//function pass array and find max of the array;
function max(arr){
    if(arr.length!==0){
        let max=Number.MIN_SAFE_INTEGER;
        for(let val of arr){
            if(val>max){
                max=val;
            }
        }
        return max;
    }

}


console.log(max([1,21,3,85,5,60,7,8]));

//one array and crete a new array for even no and an arry on odd array

function evenodd(arr){
    let even=[];
    let odd=[];
   
    for(let val of arr){
    if(val%2==0){
                even.push(val);
            }
            else{
                odd.push(val);
            }

        
}        return {even,odd};

}       

console.log(evenodd([12,3,5,68,53]));

let data=[1,2,3,4,5,6];
let arr1=data.forEach((ele,index,array)=>{
    console.log(ele);
    console.log(index);
    console.log(array);
    return ele;

})
console.log(arr1);

// let final=data.map((ele)=>{
//     return ele*2;

// })
let final=data.filter((ele,index)=>{
    if(index%2==0){
        return ele;
    }

})

console.log(final);
*/

let data = [20,40,50,60];
let arr1 = data.reduce((acc, ele) => {
    let newv=acc+ele;
    return newv
});
console.log(arr1);  










