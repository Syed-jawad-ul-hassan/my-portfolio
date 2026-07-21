// Dark mode toggle
const darkModeBtn = document.getElementById("darkModeToggle");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "☀️";
  } else {
    darkModeBtn.textContent = "🌙";
  }
});

// Fetch random fact
const factBtn = document.getElementById("factBtn");
const factOutput = document.getElementById("factOutput");

factBtn.addEventListener("click", () => {
  factOutput.textContent = "Loading...";

  fetch("https://api.quotable.io/random")
    .then((response) => response.json())
    .then((data) => {
      factOutput.textContent = `"${data.content}" — ${data.author}`;
    })
    .catch((error) => {
      factOutput.textContent = "Oops! Couldn't load the quote. Try again.";
      console.error(error);
    });
});
