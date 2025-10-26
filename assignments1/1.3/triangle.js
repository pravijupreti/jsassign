document.addEventListener("DOMContentLoaded",()=>{
    const sides = document.getElementById("sides");
    const identity = document.getElementById("identity");
    const button = document.getElementById("identifier");

    button.addEventListener("click",()=>{
        const [a,b,c] = sides.value.split(",").map(Number);
        identityconf = String
        if(a ==b && b == c){
            identityconf = "equilateral " 
        }

        else if(a ==b || b == c || c == a ){
            identityconf = "isosceles" 
        }

        else{
                identityconf = "scalene"
        }

        identity.innerHTML = `Triangle is of kind: <b>${identityconf}</b>`;
    });
});