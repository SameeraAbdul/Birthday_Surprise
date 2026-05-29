document
.getElementById("surpriseBtn")
.addEventListener("click",function(){

    document
    .getElementById("surpriseMessage")
    .classList.remove("hidden");

    // play music

    document
    .getElementById("birthdaySong")
    .play();

});
let text = "Gayathri 💖";

let index = 0;

function typeEffect(){

    if(index < text.length){

        document
        .getElementById("name")
        .innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect,150);
    }
}

typeEffect();