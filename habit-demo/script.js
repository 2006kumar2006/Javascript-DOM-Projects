const input_box = document.getElementById("input");
const button = document.getElementById("addBtn");
const result = document.getElementById("result");
const list = document.getElementById("list");

button.addEventListener("click", function () {
  let input = input_box.value.trim();

  if (input_box.value.trim() === "") {
    result.textContent = "Enter the valid value";
    return;
  }

  result.textContent = "";

  let count = 0;

  const newvalue = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = `${input} - ${count} days`;
  newvalue.appendChild(text);

  const done = document.createElement("button");
  done.textContent = "Done";
  newvalue.appendChild(done);

  const clear = document.createElement("button");
  clear.textContent = "Delete";
  newvalue.appendChild(clear);
  list.appendChild(newvalue);

  done.addEventListener("click", function () {
    count++;
    text.textContent = `${input} - ${count} days`;
  });

  clear.addEventListener("click", function () {
    newvalue.remove();
  });

  input_box.value = "";
});
