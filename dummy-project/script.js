const name_box = document.getElementById("name");
const amount_box = document.getElementById("amount");
const button = document.getElementById("CalBtn");
const total = document.getElementById("total");
const result = document.getElementById("result");
const list = document.getElementById("list");

let sum = 0;

button.addEventListener("click", function () {
  const name = name_box.value.trim();
  const amount = amount_box.value.trim();

  sum = sum + Number(amount);

  if (name_box.value.trim() === "" || amount_box.value.trim() === "") {
    result.textContent = "Enter the valid value";
    return;
  }

  total.textContent = ` Rs:${sum}`;

  const add = document.createElement("li");
  add.textContent = `${name} :  Rs${amount}`;

  const btn = document.createElement("button");
  btn.textContent = "Delete";
  add.appendChild(btn);
  list.appendChild(add);
   
 btn.addEventListener("click", function () {
    add.remove();
    sum = sum - Number(amount);
    total.textContent = `Rs:${sum}`;
});


 name_box.value = "";
    amount_box.value = "";
});

// const input = document.getElementById("input");
// const list = document.getElementById("list");
// const button = document.getElementById("addBtn");
// const result = document.getElementById("result");
// const clear = document.getElementById("clear");

// button.addEventListener("click", function () {
//   const update = input.value.trim();

//   if (input.value.trim() === "") {
//     result.textContent = "Enter the valid value";
//     return;
//   }
//   result.textContent = "";

//   const newvalue = document.createElement("li");
//   newvalue.textContent = update;
//   const Del = document.createElement("button");
//   Del.textContent = "DelBtn";
//   newvalue.appendChild(Del);

// Del.addEventListener("click", function(){
//   newvalue.remove();
// })
//   list.appendChild(newvalue);
// });

// clear.addEventListener("click", function () {
//   list.textContent = "";
// });
