
const input = document.getElementById("input");
const list = document.getElementById("list");
const button = document.getElementById("addBtn");

button.addEventListener("click", function(){
    const newText = input.value;

    if (newText.trim() !== "") {
        const newList = document.createElement("li")
        newList.textContent = newText;

        list.appendChild(newList);

        input.value = "";
    }
});                                                                                 