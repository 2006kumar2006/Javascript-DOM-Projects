const input_box = document.getElementById("input");
const button = document.getElementById("addBtn");
const result = document.getElementById("result");
const list = document.getElementById("list");

button.addEventListener("click", function () {
  let name = input_box.value.trim();

  if (input_box.value.trim() === "") {
    result.textContent = "Enter the valid value";
    return;
  }
  result.textContent = "";

  let count = 0;

  const newvalue = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = `${name} - ${count} days`;
  newvalue.appendChild(text);

  const done = document.createElement("button");
  done.textContent = "Done";
  newvalue.appendChild(done);

  const Delete = document.createElement("button");
  Delete.textContent = "Delete";
  newvalue.appendChild(Delete);

  list.appendChild(newvalue);

  done.addEventListener("click", function () {
    count++;
    text.textContent = `${name} - ${count} days.`;
  });

  Delete.addEventListener("click", function () {
    newvalue.remove();
  });

  input_box.value = "";
});
