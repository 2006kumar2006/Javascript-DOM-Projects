const button = document.getElementById("next");
const budges = [
  '<span id="badge" class="badge pending">Pending</span>',
  '<span id="badge" class="badge progress">In Progress</span>',
  '<span id="badge" class="badge done">Delivered</span>',
];
let count = 0;

button.addEventListener("click", function () {
  count++;
  if (count === budges.length) {
    count = 0;
  }
  document.getElementById("badge").outerHTML = budges[count];
});
