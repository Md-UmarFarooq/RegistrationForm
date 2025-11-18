var inputs=document.querySelectorAll(".box");
var register=document.querySelector(".btn");
register.addEventListener("click",evaluate);

function evaluate(){
    for(var i=0;i<inputs.length;i++){
        if(inputs[i].value==""){
            alert("please input all fields");
            return;
        }
    }
    if(document.querySelector(".p").value!=document.querySelector(".rp").value){
        alert("passwords dont match !");
        return;
    }
    alert("registration successful!");
    var elemets=document.querySelectorAll(".element");
    elemets[elemets.length-1].innerText="thank you u successsfully registered "+inputs[0].value;
    elemets[elemets.length-1].style.color="green";
}
