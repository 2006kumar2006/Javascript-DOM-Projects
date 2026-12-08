const name_box = document.getElementById("name");
const amount_box = document.getElementById("amount");
const button = document.getElementById("btn");
const total = document.getElementById("total");
const result = document.getElementById("result");
const list = document.getElementById("list");

let count = 0;

button.addEventListener("click", function () {
  const input = name_box.value.trim();
  const amount = amount_box.value.trim();

  count = count + Number(amount);

  if (name_box.value.trim() === "" || amount_box.value.trim() === "") {
    result.textContent = "Enter the valid value";
    return;
  }
  result.textContent = "";

  total.textContent = `RS:${count}`;

  const newvalue = document.createElement("li");
  newvalue.textContent = `Product   ${input} Rs: ${amount}`;

  const newbtn = document.createElement("button");
  newbtn.textContent = "Delete";
  newvalue.appendChild(newbtn);
  list.appendChild(newvalue);

  newbtn.addEventListener("click", function () {
    newvalue.remove();
    count = count - Number(amount);
    total.textContent  = `Rs: ${count}`;
  });

  name_box.value = "";
  amount_box.value = "";
});
