<audio id="CoffeeSound" src="Coffee.mp3"></audio>
<script src="script.js"></script>
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", function(){
        document.querySelector("#menu").scrollIntoView({
            behavior:"smooth"
        });
    });
});
const cards = document.querySelectorAll(".card");
const sound = document.getElementById("coffeeSound");

cards.forEach(card => {
    card.addEventListener("click", () => {
        sound.currentTime = 0;
        sound.play();
    });
});
const sound = document.getElementById("CoffeeSound");

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        if(sound){
            sound.currentTime = 0;
            sound.play();
        }
    });
});
<audio id="coffeeSound" src="Coffee.mp3"></audio>
<script src="script.js"></script>>