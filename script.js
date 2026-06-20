function openCard(){

document.getElementById("card").style.display="block";

confetti({
particleCount:200,
spread:120
});

}

let slide=0;

const images=document.querySelectorAll(".slider img");

setInterval(()=>{

images[slide].classList.remove("active");

slide=(slide+1)%images.length;

images[slide].classList.add("active");

},3000);

const music=document.getElementById("music");

function toggleMusic(){

if(music.paused){

music.play();

}

else{

music.pause();

}

}