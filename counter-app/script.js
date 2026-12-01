const number = document.getElementById("number");
document.getElementById("add").addEventListener("click", increment);
document.getElementById("sub").addEventListener("click", decrement);
document.getElementById("resetBtn").addEventListener("click", resetfn);

let count = 0;

function render() {
  number.textContent = count;
}

function increment() {
  count++;
  render();
}

function decrement() {
  count--;
  color = "#ef4444";
  render();
}

function resetfn() {
  count = 0;
  render();
}
