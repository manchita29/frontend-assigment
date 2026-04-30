/*
let mohandas={
    city:"up",
    ismarriued:false,
    skills:["html","css","js"],
};
console.log(mohandas.skills);

let khan=new Object({
    age : 23,
    city : "up",
    ismarried : true,
    skills : ["html","css","js"],
})
khan.gender="male";
console.log(khan);

let final=new Object({
    name:"mohandas",
    happy:new Object({
        city:"up",
        ismarried:false,
        skills:["html","css","js"],
    }),
});
console.log(final.happy);

let arr=["moh",new Object({
    name:"mohandas",
    city:"up",
    ismarried:false,
    skills:["html","css","js"],
})];


console.log(arr);

*/
let kartik={
    name:"kartik",
    city:"hp",
    ismarried:true,
    skills:["html","css","js"], 
};
// console.log(Object.keys(kartik));
// console.log(Object.values(kartik));
// console.log(Object.entries(kartik));

// console.log(Object.seal(kartik));
// console.log(Object.isSealed(kartik));
console.log(Object.freeze(kartik));
console.log(Object.isFrozen(kartik));
kartik.city="up";
kartik.gender="male";
console.log(kartik);

let das=`{"name":"kartik","city":"hp","ismarried":true,"skills":["html","css","js"]}`;
let obj=JSON.parse(das);
console.log(obj);
let str=JSON.stringify(obj);
console.log(str);


