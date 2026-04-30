let btn=document.querySelector('#but');
// btn.addEventListener('click',()=>{
//     document.body.style.backgroundColor='black';
// });

// let btn1=document.querySelector('#but1'); 
// btn1.addEventListener('click',()=>{
//     document.body.style.backgroundColor='blue';
// });

// btn.addEventListener('click',()=>{
//     document.body.classList.toggle('btnclass');
//     btn.textContent="white";
// });
let h2=document.querySelector('#para');
// h2.textContent='hello world';
h2.innerHTML='<h1>hello world</h1>';
let input=document.querySelector('input');
function inputfunction(e){
    let value=e.target.value;
    if(value==="red"){
        document.body.style.backgroundColor='red';
    }
    else{
        document.body.style.backgroundColor='white';
    }

}
input.addEventListener('input',inputfunction);




