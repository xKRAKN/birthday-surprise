
/* =========================
   BIRTHDAY MUSIC PLAYER
========================= */

const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");

if (birthdayMusic && musicButton) {

  musicButton.addEventListener("click", async () => {

    if (birthdayMusic.paused) {

      try {
        await birthdayMusic.play();

        musicButton.textContent = "Ⅱ Pause Birthday Song";

        musicStatus.textContent =
          "Now playing Happy Birthday by JJ Heller ♡";

      } catch (error) {

        musicStatus.textContent =
          "Please check that your birthday song file is in the music folder.";

      }

    } else {

      birthdayMusic.pause();

      musicButton.textContent = "♫ Play Birthday Song";

      musicStatus.textContent =
        "Your birthday song is paused ♡";

    }

  });

  birthdayMusic.addEventListener("ended", () => {

    musicButton.textContent = "♫ Play Birthday Song";

    musicStatus.textContent =
      "Hope you enjoyed the birthday song! ❤️";

  });

}


/* =========================
   SURPRISE ENVELOPE
========================= */

const surpriseEnvelope = document.getElementById("surpriseEnvelope");
const surpriseButton = document.getElementById("surpriseButton");
const surpriseHint = document.getElementById("surpriseHint");

if (surpriseEnvelope && surpriseButton) {

  surpriseButton.addEventListener("click", () => {

    const isOpen = surpriseEnvelope.classList.toggle("open");

    surpriseButton.textContent = isOpen
      ? "Close your surprise ♡"
      : "Tap to reveal your surprise ♡";

    surpriseButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    surpriseHint.textContent = isOpen
      ? "A little message filled with love, just for you! ❤️"
      : "💌 You have a little surprise waiting for you!";

  });

}
