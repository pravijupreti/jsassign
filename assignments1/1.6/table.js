document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("numberInput");
  const button = document.getElementById("generateBtn");
  const container = document.getElementById("tableContainer");

  button.addEventListener("click", () => {
    const n = Number(input.value);

    if (isNaN(n) || n <= 0 || !Number.isInteger(n)) {
      container.innerHTML = "<p style='color:red'>Please enter a valid positive integer.</p>";
      return;
    }

    let tableHTML = "<table>";
    for (let i = 1; i <= n; i++) {
      tableHTML += "<tr>";
      for (let j = 1; j <= n; j++) {
        tableHTML += `<td>${i * j}</td>`;
      }
      tableHTML += "</tr>";
    }
    tableHTML += "</table>";

    container.innerHTML = tableHTML;
  });
});
