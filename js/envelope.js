function setupEnvelope() {
  const envelope = document.getElementById("envelope");
  const heartSeal = document.getElementById("heart-seal");

  const flap = document.querySelector(".envelope-flap");
  const letter = document.getElementById("letter-preview");

  const instruction = document.getElementById("instruction");
  const openingMessage = document.getElementById("opening-message");

  let isOpening = false;

  heartSeal.addEventListener("click", function () {
    if (isOpening) return;

    isOpening = true;
    heartSeal.disabled = true;

    // 1. Heart seal presses
    heartSeal.classList.add("is-pressed");

    instruction.textContent = "a little surprise awaits...";

    // 2. Envelope flap starts opening
    setTimeout(() => {
      envelope.classList.add("is-opening");
    }, 400);

    // 3. Wait for flap rotation to finish
    setTimeout(() => {
      startWaveTransition();
    }, 850);

    // Letter can still emerge behind the wave
    setTimeout(() => {
      flap.classList.add("flap-behind");
      letter.classList.add("letter-emerging");
    }, 1600);
  });
}
