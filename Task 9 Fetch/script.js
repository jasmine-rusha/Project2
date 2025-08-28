// DOM elements
const loadBtn = document.getElementById("load-btn");
const refreshBtn = document.getElementById("refresh-btn");
const copyBtn = document.getElementById("copy-btn");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const statusDiv = document.getElementById("status");

// 🎯 Hardcoded quotes
const quotes = [
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" }
];

// Show last saved quote if available
window.addEventListener("DOMContentLoaded", () => {
  const savedQuote = localStorage.getItem("quote");
  const savedAuthor = localStorage.getItem("author");
  if (savedQuote) {
    quoteText.textContent = `"${savedQuote}"`;
    quoteAuthor.textContent = savedAuthor ? `— ${savedAuthor}` : "— Unknown";
    enableButtons();
  }
});

// Pick and display a random quote
function showRandomQuote() {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.textContent = `"${random.text}"`;
  quoteAuthor.textContent = random.author ? `— ${random.author}` : "— Unknown";

  // Save to localStorage
  localStorage.setItem("quote", random.text);
  localStorage.setItem("author", random.author || "Unknown");

  statusDiv.textContent = "Quote loaded!";
  enableButtons();
}

// Enable Refresh & Copy buttons
function enableButtons() {
  refreshBtn.disabled = false;
  copyBtn.disabled = false;
  refreshBtn.setAttribute("aria-disabled", "false");
  copyBtn.setAttribute("aria-disabled", "false");
}

// Copy quote to clipboard
function copyQuote() {
  const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
  navigator.clipboard.writeText(text).then(() => {
    statusDiv.textContent = "Copied to clipboard!";
  });
}

// Event listeners
loadBtn.addEventListener("click", showRandomQuote);
refreshBtn.addEventListener("click", showRandomQuote);
copyBtn.addEventListener("click", copyQuote);
