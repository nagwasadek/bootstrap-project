var btn1=document.querySelector(".b1");
var btn2=document.querySelector(".b2");
var btn3=document.querySelector(".b3");
var div1=document.querySelector(".con");
var div2=document.querySelector(".con2");
var div3=document.querySelector(".con3");
btn1.onclick=function(){
    div1.classList.remove("d-none");
    setTimeout(function(){
        div1.classList.add("d-none");
    },2000);
}
btn2.onclick=function(){
    div2.classList.remove("d-none");
    setTimeout(function(){
        div2.classList.add("d-none");
    },2000);
}
btn3.onclick=function(){
    div3.classList.remove("d-none");
    setTimeout(function(){
        div3.classList.add("d-none");
    },2000);
}