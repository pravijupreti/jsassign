document.addEventListener("DOMContentLoaded", () => {
  const numberInput = document.getElementById("numberInput");
  const result = document.getElementById("result");
  const button = document.getElementById("calculateBtn");

  button.addEventListener("click", () => {
    const n = Number(numberInput.value);

    if (n <= 0 || !Number.isInteger(n)) {
      result.textContent = "Please enter a positive integer.";
      result.style.color = "red";
      return;
    }

    let sum = 0;
    for (let i = 1; i <= n; i++) {
      sum += i;
    }

    result.textContent = `The sum of all natural numbers up to ${n} is: ${sum}`;
    result.style.color = "green";
  });
});
