
// SURPRISE ENVELOPE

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
