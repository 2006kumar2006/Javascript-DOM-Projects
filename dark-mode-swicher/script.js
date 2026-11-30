const body = document.body;
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeBtn.textContent = "Light Mode ";
}

function switchTheme() {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "Dark Mode";
    localStorage.setItem("theme", "light");
  }
}

themeBtn.addEventListener("click", switchTheme);
