const input = document.getElementById("input");
const list = document.getElementById("list");
const button = document.getElementById("addBtn");
const result = document.getElementById("result");
const clear = document.getElementById("clear");

button.addEventListener("click", function () {
  const update = input.value.trim();

  if (input.value.trim() === "") {
    result.textContent = "Enter the valid value";
    return;
  }
  result.textContent = "";

  const newvalue = document.createElement("li");
  newvalue.textContent = update;
  const Del = document.createElement("button");
  Del.textContent = "DelBtn";
  newvalue.appendChild(Del);
  
Del.addEventListener("click", function(){
  newvalue.remove();
})
  list.appendChild(newvalue);
});

clear.addEventListener("click", function () {
  list.textContent = "";
});


// const result = document.getElementById("count");
// const increase = document.getElementById("add");
// const decrease = document.getElementById("sub");
// const resetBtn = document.getElementById("resetBtn");

// let count = 0;

// increase.addEventListener("click", function () {
//   count++;
//   result.textContent = count;
// });

// decrease.addEventListener("click", function () {
//   count--;
//   result.textContent = count;
// });

// resetBtn.addEventListener("click", function () {
//   count = 0;
//   result.textContent = count;
// });
