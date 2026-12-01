
const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const website = document.getElementById("website");

const song = document.getElementById("song");
const musicControl = document.getElementById("musicControl");


// ENTER WEBSITE + START MUSIC

enterBtn.addEventListener("click", async () => {

    intro.style.display = "none";

    website.classList.add("active");

    musicControl.classList.add("visible");

    song.volume = 0.65;

    try {
        await song.play();

        document.body.classList.add("music-playing");

        musicControl.textContent = "♫ الأغنية تعمل";

    } catch (error) {

        musicControl.textContent = "▶ تشغيل الأغنية";

        console.log("Audio error:", error);

    }

    window.scrollTo(0, 0);

});


// MUSIC CONTROL

musicControl.addEventListener("click", async () => {

    if (song.paused) {

        try {
            await song.play();

            document.body.classList.add("music-playing");

            musicControl.textContent = "♫ الأغنية تعمل";

        } catch (error) {

            musicControl.textContent = "▶ تشغيل الأغنية";

        }

    } else {

        song.pause();

        document.body.classList.remove("music-playing");

        musicControl.textContent = "▶ إيقاف مؤقت";

    }

});


// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".section, .hero-image, .hero-description, .photo, .letter-paper, .ending"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


// VINYL ROTATION FOLLOWS MUSIC

song.addEventListener("play", () => {
    document.body.classList.add("music-playing");
});

song.addEventListener("pause", () => {
    document.body.classList.remove("music-playing");
});
