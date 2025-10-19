const display = document.getElementById("display");
let currentInput = "0";
let previousInput = "";
let operator = null;

function updateDisplay() {
  display.innerText = currentInput;
}

function clear() {
  currentInput = "0";
  previousInput = "";
  operator = null;
}

function appendNumber(number) {
  if (currentInput === "0" && number !== ".") {
    currentInput = number;
  } else {
    if (number === "." && currentInput.includes(".")) return;
    currentInput += number;
  }
}

function chooseOperator(op) {
  if (currentInput === "") return;
  if (previousInput !== "") calculate();
  operator = op;
  previousInput = currentInput;
  currentInput = "";
}

function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  if (isNaN(prev) || isNaN(current)) return;

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "−":
      result = prev - current;
      break;
    case "×":
      result = prev * current;
      break;
    case "÷":
      result = prev / current;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  operator = null;
  previousInput = "";
}

document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;
    if (!isNaN(value) || value === ".") {
      appendNumber(value);
    } else if (["+", "−", "×", "÷"].includes(value)) {
      chooseOperator(value);
    } else if (value === "=") {
      calculate();
    } else if (value === "AC") {
      clear();
    }

    updateDisplay();
  });
});

updateDisplay();
