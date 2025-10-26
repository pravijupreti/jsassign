document.addEventListener("DOMContentLoaded",()=>{
    const x1 = document.getElementById("x1");
    const x2 = document.getElementById("x2");
    const y1 = document.getElementById("y1");
    const y2 = document.getElementById("y2");
    const distance = document.getElementById("distance");
    const button = document.getElementById("distanceCalcBtn");

    button.addEventListener("click",()=>{
        const x11 = parseFloat(x1.value);
        const x22 = parseFloat(x2.value);
        const y11 = parseFloat(y1.value);
        const y22 = parseFloat(y2.value);

        const distancecalculated = ((x11 - x22)**2 + (y11 - y22)**2)**(1/2)

        distance.textContent = `Distance between these two points is : ${distancecalculated.toFixed(2)} m^2`;
    });
});