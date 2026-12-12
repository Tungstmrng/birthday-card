function startWaveTransition() {
  console.log("Wave transition started!");

  const waveTransition = document.getElementById("wave-transition");
  const welcomeScene = document.getElementById("welcome-scene");
  const birthdayScene = document.getElementById("birthday-scene");

  if (!waveTransition || !welcomeScene || !birthdayScene) {
    console.error("Transition elements not found.");
    return;
  }

  console.log("All transition elements found!");

  if (waveTransition.classList.contains("active")) return;

  waveTransition.classList.add("active");

  setTimeout(() => {
    console.log("Revealing birthday scene...");

    birthdayScene.classList.add("is-visible");
    console.log("Birthday classes:", birthdayScene.className);

    welcomeScene.style.display = "none";

    setTimeout(() => {
      birthdayScene.classList.add("is-animated");
      startBirthdayLetter();

      console.log("Birthday animation started!");
    }, 400);
  }, 1500);

  setTimeout(() => {
    waveTransition.classList.add("fade-out");
  }, 2100);

  setTimeout(() => {
    waveTransition.classList.remove("active", "fade-out");
    waveTransition.style.visibility = "hidden";
  }, 3000);
}
