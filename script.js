const form = document.querySelector("form");
const pointsDisplay = document.getElementById("points");

function updateScore() {
    let total = 0;

    const inputs = form.querySelectorAll("input[data-points]");

    for (const input of inputs) {
        if (input.checked) {
            total += Number(input.dataset.points);

        } else if (input.type == "number"){
            const list = input.dataset.points.split(",");
            let points;

            if (list.length > 1) {
                points = Number(list[input.value]);
            } else {
                points = Number(input.value) * Number(input.dataset.points);
            }

            total += points;
            input.closest(".row").querySelector("em").textContent = points;
        }
    }   

    pointsDisplay.textContent = total;
}
 
form.addEventListener("change", updateScore);

form.addEventListener("reset", () => {
    setTimeout(updateScore, 0); 
});

const stepButtons = document.querySelectorAll(".step")

for (const button of stepButtons){
    button.addEventListener("click", () => {
        const input = button.parentElement.querySelector("input");
        
        if (button.dataset.step == "1") {
            input.stepUp();
        } else {
            input.stepDown();
        }

        updateScore();
    });
}