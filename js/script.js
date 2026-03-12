var flip = $('#flipbook');

var sound = new Audio('sound/flip.mp3');

flip.turn({

display:'single',

autoCenter:true,

gradients:true,

elevation:120,

duration:800

});

$('.arrow.right').click(function(){

flip.turn('next');

sound.play();

});

$('.arrow.left').click(function(){

flip.turn('previous');

sound.play();

});

flip.bind('turned', function(e,page){

document.getElementById('pageNum').innerText = page;

var topbar=document.querySelector(".topbar");

if(page==1){

topbar.style.display="none";
document.querySelector(".page-number").style.display="none";

}else{

topbar.style.display="flex";
document.querySelector(".page-number").style.display="block";

}

});

/* WHATSAPP */

document.querySelectorAll('.whatsapp').forEach(function(btn){

btn.addEventListener('click',function(){

var page=flip.turn('page');

var img=document.querySelectorAll('#flipbook img')[page-1].src;

var text="Hello Ambika Bags%0A%0AI want this product:%0A"+img;

window.open("https://wa.me/917666699788?text="+text,"_blank");

});

});

/* SIDEBAR */

var sidebar=document.getElementById("sidebar");

document.querySelector(".menu").onclick=function(){

sidebar.style.left="0px";

};

document.querySelector(".close-btn").onclick=function(){

sidebar.style.left="-220px";

};

document.addEventListener("click",function(e){

if(
sidebar.style.left==="0px" &&
!sidebar.contains(e.target) &&
!e.target.classList.contains("menu")
){

sidebar.style.left="-220px";

}

});
