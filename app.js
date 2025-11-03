// script.js
function reflectMood() {
  const mood = document.getElementById("mood").value;
  const mirror = document.getElementById("mirror");
  const emoji = document.getElementById("emoji");
  const affirmation = document.getElementById("affirmation");

  const moods = {
    happy: {
      color: "#ffe066",
      emoji: "😊",
      text: "Keep smiling — your joy is contagious!"
    },
    sad: {
      color: "#a2d2ff",
      emoji: "😢",
      text: "It's okay to feel down. You're stronger than you think."
    },
    anxious: {
      color: "#ffb4a2",
      emoji: "😬",
      text: "Breathe deeply. You are safe and in control."
    },
    calm: {
      color: "#caffbf",
      emoji: "😌",
      text: "Peace begins with you. Stay grounded."
    },
    angry: {
      color: "#ffadad",
      emoji: "😡",
      text: "Let it out, then let it go. You deserve peace."
    }
  };

  document.body.style.background = moods[mood].color;
  emoji.textContent = moods[mood].emoji;
  affirmation.textContent = moods[mood].text;
}
