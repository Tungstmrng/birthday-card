/* =========================================
   BIRTHDAY LETTER ANIMATION
========================================= */

// Customize this message later.

const birthdayMessage = [
  "Today is all about you, and I hope",
  "your day is filled with happiness,",
  "laughter, and beautiful memories.",
  "",
  "First of all, happy birthday to the",
  "most wonderful person in my life.",
  "I wish you all the happiness and love",
  "that you truly deserve.",
  "",
  "I just want you to know how grateful",
  "I am to have you in my life. Thank you",
  "for [something you appreciate about her].",
  "",
  "I hope this new chapter brings you",
  "[your wishes for her future]. May you",
  "always have the courage to chase your",
  "dreams and the strength to overcome",
  "every challenge.",
  "",
  "No matter what happens, I hope you",
  "never forget how special you are.",
  "Keep smiling, keep growing, and always",
  "be the beautiful person you are.",
  "",
  "Enjoy your special day, my love. ♡",
].join("\n");

// Animation elements
const typedMessage = document.getElementById("typed-message");

const typingCursor = document.getElementById("typing-cursor");

const letterGreeting = document.querySelector(".letter-greeting");

const letterClosing = document.getElementById("letter-closing");

// Animation settings
const typingSpeed = 42;
const punctuationPause = 450;

let letterStarted = false;

// =========================================
// START LETTER ANIMATION
// =========================================

function startBirthdayLetter() {
  if (letterStarted) return;

  letterStarted = true;

  // Keep your existing greeting animation here

  // Show the portrait and birthday heading first
  setTimeout(() => {
    // Smoothly move to the first line of the letter
    centerTypingLine();

    // Wait for the scrolling animation to finish
    setTimeout(() => {
      typeMessage();
    }, 1000);
  }, 3000);
}

// =========================================
// TYPEWRITER EFFECT
// =========================================

function typeMessage() {
  const characters = Array.from(birthdayMessage);

  let index = 0;

  function writeNextCharacter() {
    if (index >= characters.length) {
      finishLetter();
      return;
    }

    const character = characters[index];

    typedMessage.textContent += character;
    index++;

    if (character === "\n") {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          centerTypingLine();
        });
      });
    }

    let delay = typingSpeed;

    // Natural pauses after punctuation
    if ([".", "!", "?"].includes(character)) {
      delay = punctuationPause;
    } else if ([",", ";", ":"].includes(character)) {
      delay = 250;
    } else if (character === "\n") {
      delay = 180;
    }

    setTimeout(writeNextCharacter, delay);
  }

  writeNextCharacter();
}

function centerTypingLine() {
  const birthdayScene = document.getElementById("birthday-scene");

  if (!birthdayScene || !typingCursor) return;

  const cursorRect = typingCursor.getBoundingClientRect();
  const sceneRect = birthdayScene.getBoundingClientRect();

  // Calculate the scroll position needed to center the cursor
  const targetPosition =
    birthdayScene.scrollTop +
    cursorRect.top -
    sceneRect.top -
    birthdayScene.clientHeight / 2 +
    cursorRect.height / 2;

  birthdayScene.scrollTo({
    top: Math.max(0, targetPosition),
    behavior: "smooth",
  });
}

function keepTypingVisible() {
  const birthdayScene = document.getElementById("birthday-scene");

  if (!birthdayScene || !typingCursor) return;

  const cursorPosition = typingCursor.getBoundingClientRect();
  const scenePosition = birthdayScene.getBoundingClientRect();

  const bottomSpace = 100;

  if (cursorPosition.bottom > scenePosition.bottom - bottomSpace) {
    birthdayScene.scrollBy({
      top: cursorPosition.bottom - scenePosition.bottom + bottomSpace,
      behavior: "smooth",
    });
  }
}

// =========================================
// FINISH LETTER
// =========================================

function finishLetter() {
  // Stop blinking cursor
  typingCursor.classList.add("hidden");

  // Reveal closing message
  setTimeout(() => {
    letterClosing.classList.add("visible");
  }, 600);
}
