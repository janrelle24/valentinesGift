const envelope = document.getElementById("envelope");
const textElement = document.getElementById("typedText");
const loveBtn = document.getElementById("loveBtn");
const portraitMsg = document.getElementById("portraitMsg");

const message = "Happy Valentine's Day lablab! 💕 ";

let index = 0;
let typingStarted = false;

/* Click to open */
envelope.addEventListener("click", () => {
    envelope.classList.add("open");

    if(!typingStarted){
        typingStarted = true;
        typeText();
    }
});

/* Typing animation */
function typeText(){
    if(index < message.length){
        textElement.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeText, 40); // typing speed
    }else{
        setTimeout(() => {
            loveBtn.style.display = "inline-block";
        }, 500);
    }
}

/* Floating hearts generator */
function createHeart(){
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.innerHTML = ["❤️","💖","💕","💗","💘"][Math.floor(Math.random()*5)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize = (12 + Math.random()*20) + "px";
    heart.style.animationDuration = (4 + Math.random()*4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

/* Heart spawn interval */
setInterval(createHeart, 500);

/* Button click action */
loveBtn.addEventListener("click", () => {
    const envelopeContainer = document.getElementById("envelopeContainer");
    envelopeContainer.style.display = "none";

    // Optionally hide the button
    portraitMsg.style.display = "block";
});