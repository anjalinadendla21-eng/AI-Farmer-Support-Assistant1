const heart = document.getElementById("heart");

const centerX = 250;
const centerY = 220;

for (let i = 0; i < 120; i++) {

    const t = (Math.PI * 2 * i) / 120;

    // Heart equation
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    const word = document.createElement("span");

    word.className = "word";
    word.innerText = "I love you";

    word.style.left = `${centerX + x * 14}px`;
    word.style.top = `${centerY - y * 14}px`;

    word.style.transform =
        `translate(-50%, -50%) rotate(${t * 180 / Math.PI - 90}deg)`;

    word.style.animationDelay = `${i * 0.02}s`;

    heart.appendChild(word);
}