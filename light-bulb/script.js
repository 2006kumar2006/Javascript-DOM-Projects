const bulb = document.getElementById("bulb");
const message = document.getElementById("message");
const button = document.getElementById("switch");
let on = false;

button.addEventListener("click", function () {
  on = !on;
  bulb.classList.toggle("on");
  document.body.classList.toggle("lit");
  message.innerHTML = "The light is <b>" + (on ? "ON" : "OFF") + "</b>";
  button.textContent = on ? "Turn off" : "Turn on";
});