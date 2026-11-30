const question = document.getElementById("question");
const answer = document.getElementById("answer");
const error = document.getElementById("error");
const button = document.getElementById("ask");

const answers = [
    "Yes, definitely",
    "Most likely";
    "Ask again later",
    "Don`t count on it",
    "very doubtful",
    "without a doubt",
];

button.addEventListener("click" , function(){
    if (question.value.trim() === "") {
        error.textContent = "Please type a question first.";
        return;
    }

   answer.textContent = answer[math.floor(math.random() * answer.length)]; 
})
