
var sound=new Audio('sound/flip.wav');

$('#flipbook').turn({
display:'single',
autoCenter:true,
gradients:true,
elevation:80,
when:{
turned:function(e,page){
document.getElementById('pageNum').innerText=page;
sound.play();
}
}
});

$('#next').click(function(){
$('#flipbook').turn('next');
});

$('#prev').click(function(){
$('#flipbook').turn('previous');
});

function toggleMenu(){
var s=document.getElementById('sidebar');
if(s.style.left==='0px'){s.style.left='-220px';}
else{s.style.left='0px';}
}




function toggleMenu(){

var sidebar = document.getElementById("sidebar");

if(sidebar.style.left === "0px"){
sidebar.style.left = "-220px";
}else{
sidebar.style.left = "0px";
}

}

document.addEventListener("click", function(event){

var sidebar = document.getElementById("sidebar");
var menuBtn = document.querySelector(".menu");

if(
sidebar.style.left === "0px" &&
!sidebar.contains(event.target) &&
!menuBtn.contains(event.target)
){
sidebar.style.left = "-220px";
}

});
