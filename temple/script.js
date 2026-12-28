function showBlessing() {

    const message = document.getElementById("message");

    message.innerHTML =
        "✨ May divine blessings always be with you ✨";

    message.style.opacity = "0";

    setTimeout(function () {

        message.style.transition = "opacity 1s";

        message.style.opacity = "1";

    }, 100);
}


function toggleMusic() {

    const music = document.getElementById("bgMusic");

    const button = document.querySelector(".music-btn");

    if (music.paused) {

        music.play();

        button.innerHTML = "⏸️ Pause Song";

    } else {

        music.pause();

        button.innerHTML = "🎵 Play Song";

    }
}