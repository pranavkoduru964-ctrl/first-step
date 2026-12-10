let line="";

input=document.getElementById("text");
function assigning(){
    line=input.value;
    let count=line.length;
    let percent=(count/200)*100;
    if (count<=200){
        input.value=input.value.slice(0,200);
        document.getElementById("line").textContent=count + "  characters typed";
    document.getElementById("show").textContent=percent+" percent completed";
    document.getElementById("bar").style.backgroundColor="green";}
        document.getElementById("bar").style.width=percent+"%";
    if (count>200){
        document.getElementById("error").textContent="type only 200";
        document.getElementById("bar").style.backgroundColor="red";
        
   }
   else{
    document.getElementById("error").textContent="";
   }
   
}
input.addEventListener("input",assigning);

