const preview = document.getElementById("preview");
const code = document.getElementById("code");
const resetBtn = document.getElementById("reset-btn");

const bgColor = document.getElementById("bgColor");
const textColor = document.getElementById("textColor");
const fontSize = document.getElementById("fontSize");
const radius = document.getElementById("radius");
const padding = document.getElementById("padding");
const fontFamily = document.getElementById("fontFamily");
const shadow = document.getElementById("shadow");
const border = document.getElementById("border");

const fontSizeValue = document.getElementById("fontSizeValue");
const radiusValue = document.getElementById("radiusValue");
const paddingValue = document.getElementById("paddingValue");

function updateStyle() {
  preview.style.backgroundColor = bgColor.value;
  preview.style.color = textColor.value;
  preview.style.fontSize = `${fontSize.value}px`;
  preview.style.borderRadius = `${radius.value}px`;
  preview.style.padding = `${padding.value}px`;
  preview.style.fontFamily = fontFamily.value;

  if (shadow.checked) {
    preview.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.3)";
  } else {
    preview.style.boxShadow = "none";
  }

  if (border.checked) {
    preview.style.border = "3px solid " + textColor.value;
  } else {
    preview.style.border = "none";
  }

  fontSizeValue.textContent = fontSize.value;
  radiusValue.textContent = radius.value;
  paddingValue.textContent = padding.value;

  showCode();
}

function showCode() {
  const lines = [
    `background-color: ${bgColor.value};`,
    `color: ${textColor.value};`,
    `font-size: ${fontSize.value}px;`,
    `font-family: ${fontFamily.value};`,
    `border-radius: ${radius.value}px;`,
    `padding: ${padding.value}px;`,
    `box-shadow: ${shadow.checked ? "0 20px 40px rgba(0, 0, 0, 0.3)" : "none"};`,
    `border: ${border.checked ? "3px solid " + textColor.value : "none"};`,
  ];
  code.textContent = lines.join("\n");
}

function resetStyle() {
  bgColor.value = "#ffffff";
  textColor.value = "#1f2937";
  fontSize.value = 18;
  radius.value = 16;
  padding.value = 30;
  fontFamily.selectedIndex = 0;
  shadow.checked = true;
  border.checked = false;
  updateStyle();
}

const controls = [
  bgColor,
  textColor,
  fontSize,
  radius,
  padding,
  fontFamily,
  shadow,
  border,
];

controls.forEach(function (control) {
  control.addEventListener("input", updateStyle);
});

resetBtn.addEventListener("click", resetStyle);

updateStyle();