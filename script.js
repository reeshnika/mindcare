/* ========== MindCare — JavaScript ========== */

/* --- Quotes List --- */
/* ========== MindCare — JavaScript ========== */

/* --- Quotes List --- */
const quotes = [
  "You are stronger than you think 🌟",
  "Every day is a fresh start 🌼",
  "Believe in yourself — you are enough 💪",
  "Stay positive, work hard, make it happen 🌻",
  "Peace begins with a smile 😊",
  "Your pace doesn’t matter, forward is forward 💫",
  "You’ve got this — trust your journey 🌸",
  "Tiny steps each day build big results 🌞",
  "🌞 Difficult roads often lead to beautiful destinations. Keep going!",
  "🌸 You are not behind; you’re building your own timeline.",
  "💪 Small progress is still progress — celebrate it.",
  "✨ One positive thought can change your whole day.",
  "🌿 Rest when you need to, but never give up.",
  "🌈 You’ve already survived 100% of your hardest days.",
  "🔥 Your potential is endless — believe it.",
  "💖 Every sunrise is a new chance to shine.",
  "🌼 Kindness to yourself is the best motivation."
];

/* --- Tips for moods --- */
const moodTips = {
  Happy: ["Keep smiling 😄", "Share your joy with someone! 🌟"],
  Sad: [
    "Take deep breaths 🌬️",
    "Listen to calming music 🎵",
    "Try a 5-minute meditation 🧘‍♂️"
  ],
  Calm: [
    "Maintain your calmness 🌿",
    "Try mindful breathing 🧘‍♀️",
    "Enjoy the quiet moment 🌸"
  ],
  Angry: [
    "Take a short walk 🚶‍♂️",
    "Count to 10 slowly 🔢",
    "Listen to soothing music 🎶"
  ]
};

/* --- Track current quote --- */
let currentQuote = "";

/* --- DOM Content Loaded --- */
window.addEventListener("DOMContentLoaded", () => {
  // Load last journal note
  const note = localStorage.getItem("journalNote");
  if (note && document.getElementById("note")) {
    document.getElementById("note").value = note;
  }

  /* --- Setup Motivation Buttons --- */
  const quoteEl = document.getElementById("quote");
  const newQuoteBtn = document.getElementById("newQuoteBtn");
  const listenBtn = document.getElementById("listenBtn");

  if (newQuoteBtn && quoteEl) {
    newQuoteBtn.addEventListener("click", () => {
      const random = Math.floor(Math.random() * quotes.length);
      currentQuote = quotes[random];
      // Fade out
      quoteEl.style.opacity = 0;
      setTimeout(() => {
        quoteEl.innerText = currentQuote;
        // Fade in
        quoteEl.style.opacity = 1;
      }, 250);
    });
  }

  if (listenBtn && quoteEl) {
    listenBtn.addEventListener("click", () => {
      if (!currentQuote) {
        alert("Please click 'New Quote' first! 💬");
        return;
      }
      const utterance = new SpeechSynthesisUtterance(currentQuote);
      utterance.lang = "en-US";
      utterance.rate = 1.0;
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    });
  }
});

/* --- Save Mood Function --- */
function saveMood(mood) {
  localStorage.setItem("mood", mood);
  const msg = document.getElementById("message");
  if (!msg) return;

  let emoji = "";
  switch (mood) {
    case "Happy":
      emoji = "😊";
      break;
    case "Sad":
      emoji = "😔";
      break;
    case "Calm":
      emoji = "😌";
      break;
    case "Angry":
      emoji = "😤";
      break;
  }

  msg.innerHTML = `Mood saved: <strong>${mood}</strong> ${emoji}`;

  // Show tips for that mood
  if (moodTips[mood]) {
    const tipsList = moodTips[mood].map((t) => `<li>${t}</li>`).join("");
    msg.innerHTML += `
      <div style="
        background-color:#ffe6f2;
        border-radius:12px;
        padding:10px 15px;
        margin-top:10px;
        text-align:left;
        display:inline-block;
        box-shadow:0 2px 6px rgba(0,0,0,0.1);
      ">
        <ul style="margin:0; padding-left:20px;">${tipsList}</ul>
      </div>
    `;
  }
}

/* --- Save Journal Note --- */
function saveNote() {
  const noteField = document.getElementById("note");
  if (!noteField) return;
  const note = noteField.value.trim();
  if (!note) return;

  localStorage.setItem("journalNote", note);
  const savedMsg = document.getElementById("saved");
  if (savedMsg) {
    savedMsg.innerText = "Saved successfully 💖";
    setTimeout(() => (savedMsg.innerText = ""), 2000);
  }
}