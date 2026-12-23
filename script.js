const form = document.querySelector("form");
const pointsDisplay = document.getElementById("points");

function updateBonuses() {
    const bonuses = form.querySelectorAll("input[data-needs]");

    for (const bonus of bonuses) {
        const mainTask = document.getElementById(bonus.dataset.needs);
        bonus.disabled = !mainTask.checked;

        if (bonus.disabled) {
            bonus.checked = false;
        }
    }
}

function updateScore() {
    updateBonuses();
    let total = 0;

    const runs = form.querySelectorAll(".run");

    for (const run of runs) {
        let runTotal = 0;
        const inputs = run.querySelectorAll("input[data-points]");

        for (const input of inputs) {
            if (input.checked) {
                runTotal += Number(input.dataset.points);

            } else if (input.type == "number"){
                const list = input.dataset.points.split(",");
                let points;

                if (list.length > 1) {
                    points = Number(list[input.value]);
                } else {
                    points = Number(input.value) * Number(input.dataset.points);
                }

                runTotal += points;
                input.closest(".row").querySelector("em").textContent = points;
            }
        }   
        
        run.querySelector("h2 em").textContent = runTotal;
        total += runTotal;
    }
    pointsDisplay.textContent = total;
}
 
form.addEventListener("change", updateScore);

form.addEventListener("reset", (event) => {
    if (confirm("Wirklich zurücksetzten")) {
        setTimeout(updateScore, 0); 
    } else {
        event.preventDefault();
    }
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

updateScore();