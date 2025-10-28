// POP Quote Generator with Countdown & Auto-Change Quotes

// ===== QUOTES =====
const quotes = [
  {
    text: "Khaki off, creativity on. Congratulations on your POP!",
    author: "— Celebrate",
  },
  {
    text: "From parade square to the keyboard — the world needs your code.",
    author: "— Future Developer",
  },
  {
    text: "You served. You learned. Now go build. POP well celebrated!",
    author: "— NYSC",
  },
  {
    text: "One chapter closed, countless lines of code ahead. Congrats!",
    author: "— A Friend",
  },
  {
    text: "Parade ground today, production deploy tomorrow. You got this!",
    author: "— Tech Mentor",
  },
  { text: "Service complete. Dreams resumed. Code boldly.", author: "— You" },
  {
    text: "From ad hoc to async — may your errors be few and your merges clean.",
    author: "— Fellow Coder",
  },
  {
    text: "Khaki faded, ambition remains. Happy POP and happy coding!",
    author: "— Well Wisher",
  },
  {
    text: "You marched through. Now ship something you’re proud of.",
    author: "— Senior Dev",
  },
  {
    text: "POP unlocked: new permissions — explore, build, inspire.",
    author: "— Community",
  },
];

// ===== SELECTORS =====
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const tweetBtn = document.getElementById("tweetBtn");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function showRandomQuote() {
  const idx = Math.floor(Math.random() * quotes.length);
  const q = quotes[idx];
  quoteEl.innerHTML = `<p>${escapeHtml(q.text)}</p>`;
  authorEl.textContent = q.author;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Copy to clipboard
copyBtn.addEventListener("click", async () => {
  const text = quoteEl.innerText.trim() + " " + authorEl.innerText.trim();
  try {
    await navigator.clipboard.writeText(text);
    const icon = copyBtn.querySelector("i");
    icon.classList.replace("fa-copy", "fa-check");
    icon.classList.replace("fa-regular", "fa-solid");
    setTimeout(() => {
      icon.classList.replace("fa-check", "fa-copy");
      icon.classList.replace("fa-solid", "fa-regular");
    }, 1000);
  } catch (err) {
    alert("Could not copy to clipboard.");
  }
});

// Tweet
tweetBtn.addEventListener("click", () => {
  const text = quoteEl.innerText.trim() + " " + authorEl.innerText.trim();
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    text
  )}`;
  window.open(url, "_blank");
});

newQuoteBtn.addEventListener("click", showRandomQuote);

const popDate = new Date("2025-11-06T09:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = popDate - now;

  if (diff <= 0) {
    document.querySelector(".countdown-box h2").innerText = "🎉 Happy POP Day!";
    document.getElementById("countdown").style.display = "none";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

showRandomQuote();
setInterval(showRandomQuote, 7000);
