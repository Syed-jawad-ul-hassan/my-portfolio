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

// Fetch random cat fact
const factBtn = document.getElementById("factBtn");
const factOutput = document.getElementById("factOutput");

factBtn.addEventListener("click", () => {
  factOutput.textContent = "Loading...";

  fetch("https://catfact.ninja/fact")
    .then((response) => response.json())
    .then((data) => {
      factOutput.textContent = data.fact;
    })
    .catch((error) => {
      factOutput.textContent = "Oops! Couldn't load the fact. Try again.";
      console.error(error);
    });
});
