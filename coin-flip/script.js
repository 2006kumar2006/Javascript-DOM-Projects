const coin = document.getElementById("coin"); //div(?)
const result = document.getElementById("result"); //p (flip the coin to decide)
const button = document.getElementById("flip");  //button (flip coin )
const heads = document.getElementById("heads"); // heads
const tails = document.getElementById("tails"); // tails

button.addEventListener('click', function(){
    const isHeads = math.random() < 0.5;
    coin.textContent = isHeads ? "H" : "T";
    result.textContent = isHeads ? "It`s Heads!" : "Its tails!";
    counter.textContent = Number(counter.textContent) + 1;
})