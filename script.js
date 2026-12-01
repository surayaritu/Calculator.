
const display = document.getElementById("display");
const previous = document.getElementById("previous");
const calBtn = document.querySelectorAll(".calBtn");

let expression = "";
let resultShown = false;

calBtn.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const value = btn.dataset.value;

        if (value === "AC") {
            expression = "";
            display.innerText = "0";
            previous.innerText = "";
            resultShown = false;
        }

        else if (value === "=") {
            calculate();
        }

        else if (value === "%") {
            expression += "/100";
            display.innerText = expression;
            resultShown = false;
        }

        else {
            if (resultShown && !isNaN(value)) {
                expression = "";
                previous.innerText = "";
            }

            resultShown = false;
            expression += value;
            display.innerText = expression;
        }
    });
});

function calculate() {
    if (expression === "") {
        return;
    }

    try {
        // Allow only calculator characters
        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const answer = Function("return " + expression)();

        if (!isFinite(answer)) {
            throw new Error("Math error");
        }

        previous.innerText = expression + " =";
        display.innerText = Number(answer.toPrecision(12));
        expression = String(Number(answer.toPrecision(12)));
        resultShown = true;
    }

    catch (error) {
        display.innerText = "Error";
        expression = "";
        resultShown = true;
    }
}

