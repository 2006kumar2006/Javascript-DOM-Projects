const box = document.getElementById("box");
const btn = document.getElementById("btn");
const list = document.getElementById("list");

btn.addEventListener("click", function () {
  let task = box.value;

  if (task.trim() !== "") {
    const output = document.createElement("li");
    output.textContent = task;
    list.appendChild(output);
    box.value = "";
  }
});
