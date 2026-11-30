const year = document.getElementById("year");
const result = document.getElementById("result");
const button = document.getElementById("calc");

button.addEventListener("click", function () {
  const age = new Date().getFullYear() - Number(year.value);
  if (year.value === "" || age < 0 || age > 120) {
    result.textContent = "Enter a valid birth year";
    return;
  }
  result.innerHTML = "You are about <strong>" + age + "</strong> years old";
});