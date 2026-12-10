let arr=JSON.parse(localStorage.getItem("ar")) || [];
let inp=document.getElementById("inp");
let button=document.getElementById("button");
let sho=document.getElementById("show");
button.addEventListener("click",display);
rendertasks();
function savetasks(){
    localStorage.setItem("ar",JSON.stringify(arr));

}
function rendertasks(){
    for (let i=0;i<arr.length;i++){
        show(arr[i]);
    }
}
function display(){
    if (inp.value.trim()==""){
        alert("enter a task");
        return;
    }
    newtask={
        id : Date.now(),
        name:inp.value,
        status:false

    }
    arr.push(newtask);
    savetasks();
    show(newtask);
    inp.value="";
}
function show(n){
    sho.insertAdjacentHTML("beforeend",
        `<div class="cont" data-id=${n.id}>
        <input type="checkbox" ${n.status ? "checked":""}>
        <p> ${n.name}</p>
        <button id="del">delete</button>
        </div> `
    )
    let parent=sho.querySelector(`.cont[data-id="${n.id}"]`);
    let checkbox=parent.querySelector("input");
    let p=parent.querySelector("p");
    let b=parent.querySelector("button");
    p.style.textDecoration = n.status ? "line-through" : "none";
    checkbox.addEventListener("change",function(){
        n.status=this.checked;
        p.style.textDecoration = n.status ? "line-through" : "none";
        savetasks();
    })
    b.addEventListener("click",function(){
        parent.remove();
        arr=arr.filter(item => n.id!=item.id);
        savetasks();
    })
    

}
inp.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        display();
    }
});