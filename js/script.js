var flip = $('#flipbook');

flip.turn({
display:'single',
autoCenter:true,
gradients:true,
elevation:120,
duration:800
});


$('.tap-right').click(function(){
flip.turn('next');
});

$('.tap-left').click(function(){
flip.turn('previous');
});


$(document).on('click','.arrow.right',function(){
flip.turn('next');
});

$(document).on('click','.arrow.left',function(){
flip.turn('previous');
});


$('.cover-arrow').click(function(){
flip.turn('next');
});


flip.bind('turned', function(e,page){

document.getElementById('pageNum').innerText = page;

var topbar=document.querySelector(".topbar");
var pageNumber=document.getElementById("pageNumber");

if(page==1){
topbar.style.display="none";
pageNumber.style.display="none";
}else{
topbar.style.display="flex";
pageNumber.style.display="block";
}

});


/* WHATSAPP SEND PRODUCT */

document.querySelectorAll('.whatsapp').forEach(function(btn){

btn.addEventListener('click',function(){

var page=flip.turn('page');
var img=document.querySelectorAll('#flipbook img')[page-1].src;

var msg="Hello Ambika Bags%0A%0AI want this product:%0A"+img;

window.open("https://wa.me/917666699788?text="+msg,"_blank");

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