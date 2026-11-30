const preview = document.getElementById("preview");
const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");
const angle = document.getElementById("angle");
const angleValue = document.getElementById("angle-value");
const code = document.getElementById("code");
const swap = document.getElementById("swap");

swap.addEventListener("click", function () {
  [color1.value, color2.value] = [color2.value, color1.value];
  update();
});
update();



function update() {
  const css = `linear-gradient(${angle.value}deg, ${color1.value}, ${color2.value})`;
  preview.style.background = css;
  angleValue.textContent = angle.value;
  code.textContent = `background:${css};`;
}

color1.addEventListener("input", update);
color2.addEventListener("input", update);
angle.addEventListener("input", update);
