const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", function () {
  const city = input.value;
  getweather(city);
});

async function getweather(city) {
  try {
    const response = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await response.json();
    const temp = data.current_condition[0].temp_C;
    result.textContent = city + " city " + temp + " °C";
  } catch (error) {
    result.textContent = "city not found";
  }
}
