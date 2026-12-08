const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const value = button.dataset.value;
        const action = button.dataset.action;
        if (action === "clear") {
            display.value = "";
        }
        else if (action === "delete") {
            display.value = display.value.slice(0, -1);
        }
        else if (action === "calculate") {
            try {
                if (display.value.trim() === "") return;
                const expression = display.value;
                if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
                    throw new Error("Invalid input");
                }
                const result = Function(
                    '"use strict"; return (' + expression + ')'
                )();
                if (!Number.isFinite(result)) {
                    throw new Error("Invalid calculation");
                }
                display.value = result;
            } catch {
                display.value = "Error";
            }
        }
        else if (value !== undefined) {
            display.value += value;
        }
    });
});