

const input = document.getElementById("input");
const result = document.getElementById("result");
const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  const city = input.value;
  getweather(city);
});

async function getweather(city) {
  try {
    const response = await fetch(`https://wttr.in/${city}?format=j1`);
    const json = await response.json();
    console.log(json);
    const output = json.current_condition[0].temp_C;
    const output_1 = json.current_condition[0].humidity;
    result.textContent =
      city + " city " + output + "°C " + " Humidity " + output_1 + "%";
  } catch (error) {
    result.textContent = "city is not found";
  }
}
