document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("celsiusInput");
  const button = document.getElementById("convertBtn");
  const fahrenheitOutput = document.getElementById("fahrenheitOutput");
  const kelvinOutput = document.getElementById("kelvinOutput");

  button.addEventListener("click", () => {
    const celsius = parseFloat(input.value);

    if (isNaN(celsius)) {
      fahrenheitOutput.textContent = "Please enter a valid number!";
      kelvinOutput.textContent = "";
      return;
    }

    const fahrenheit = (celsius * 9) / 5 + 32;
    const kelvin = celsius + 273.15;

    fahrenheitOutput.textContent = `Fahrenheit: ${fahrenheit.toFixed(2)} °F`;
    kelvinOutput.textContent = `Kelvin: ${kelvin.toFixed(2)} K`;
  });
});
