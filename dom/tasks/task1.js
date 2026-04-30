let btn=document.querySelector("#btn");
let main=document.querySelector("#main");
async function getData() {
    let res=await fetch("https://fakestoreapiserver.reactbd.org/api/products");
    let newdata=await res.json();
    console.log(newdata);
    newdata.forEach((element) => {
    
}


