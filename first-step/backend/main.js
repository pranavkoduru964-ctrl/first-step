let count=0;
let number=document.getElementById("count");
let inB=document.getElementById("increase");
let deB=document.getElementById("decrement");
let reB=document.getElementById("rese");
inB.addEventListener("click",increment);
deB.addEventListener("click",decrease);
reB.addEventListener("click",reset);
function increment(){
    count++;
    number.textContent=count;}
function decrease(){
    count--;
    number.textContent=count;
}
function reset(){
    count=0;
    number.textContent=count;
}