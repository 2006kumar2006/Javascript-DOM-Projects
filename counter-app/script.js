const number = document.getElementById("number");
const increment = document.getElementById("add");
const decrement = document.getElementById("sub");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

increment.addEventListener("click", function () {
  count++;
  number.textContent = count;
});

decrement.addEventListener("click", function () {
  count--;
  number.textContent = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;
  number.textContent = count;
});
