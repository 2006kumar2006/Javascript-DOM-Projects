const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from");
 const toSelect = document.getElementById("to");
 const swapBtn = document.getElementById("swap-btn");
 const convertBtn = document.getElementById("convert-btn");
 const resultText = document.getElementById("result-text");
 const rateText = document.getElementById("rate-text");

 const currencies = [
  "USD",
  "EUR",
   "INR",
   "GBP",
   "JPY",
   "AUD",
   "CAD",
   "CHF",
   "SGD",
   "AED", ];

   function fillSelects () {
    currencies.forEach((currency)=> {
      fromSelect.innerHTML += ` <option value = "${currency}" > ${currency} </option>`;
      toSelect.innerHTML += `<option value = "${currency}" > ${currency} </option>`;
    });
      fromSelect.value = "USD";
      toSelect.value = "INR";
    }

   async function convert () {
    const amount = Number(amountInput.value);
    const from = fromSelect.value;
    const to = toSelect.value;

    if(amountInput.value === "" || amount < 0 ) {
      rateText.textContent = "Enter the valid number"
      return;

    }

    if(from === to) {
      resultText.textContent = `${amount.toLocaleString()} ${to}`;
      rateText.textContent = "You select the both currency "
      return;
    }

     resultText.textContent = "Converting...";
      rateText.textContent = "";

    try{
      const url = await fetch(`https://open.er-api.com/v6/latest/${from}`);
      const data = await  url.json();
      const rate = data.rates[to]; 
      const total = amount * rate;

      const formattedAmount = amount.toLocaleString("en-IN");
      const formattedTotal = total.toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      });

      rateText.textContent = `1 ${from} ${rate.toFixed(4)} ${to}`;
      resultText.textContent = `${formattedAmount} ${from} = ${formattedTotal} ${to}`;


    } catch(error) {
      rateText.textContent = "Check the internet connecton"
      rateText.textContent = "";

    }
   }

   function swapCurrencies () {

    [fromSelect.value , toSelect.value] = [toSelect.value , fromSelect.value];
     convert();
   }

   convertBtn.addEventListener("click",  convert);
   swapBtn.addEventListener("click", swapCurrencies);


  amountInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    convert();
  }
});


   fillSelects()