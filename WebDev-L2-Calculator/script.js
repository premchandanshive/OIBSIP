const display = document.querySelector("#display");
const expressionLine = document.querySelector("#expression");
const message = document.querySelector("#message");
const keys = document.querySelectorAll(".key");

let currentInput = "0";
let storedValue = null;
let currentOperator = null;
let waitingForNextValue = false;
let justCalculated = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function updateExpression(text) {
  expressionLine.textContent = text || " ";
}

function showMessage(text) {
  message.textContent = text;
}

function clearCalculator() {
  currentInput = "0";
  storedValue = null;
  currentOperator = null;
  waitingForNextValue = false;
  justCalculated = false;
  updateExpression("Ready");
  showMessage("Tip: You can also use your keyboard.");
  updateDisplay();
}

function enterNumber(value) {
  if (justCalculated) {
    currentInput = value === "." ? "0." : value;
    storedValue = null;
    currentOperator = null;
    justCalculated = false;
    updateExpression(" ");
  } else if (waitingForNextValue) {
    currentInput = value === "." ? "0." : value;
    waitingForNextValue = false;
  } else if (value === ".") {
    if (!currentInput.includes(".")) currentInput += ".";
  } else {
    currentInput = currentInput === "0" ? value : currentInput + value;
  }
  updateDisplay();
}

function calculate(left, right, operator) {
  switch (operator) {
    case "+": return left + right;
    case "−": return left - right;
    case "×": return left * right;
    case "÷": return right === 0 ? null : left / right;
    default: return right;
  }
}

function formatResult(number) {
  if (!Number.isFinite(number)) return "Error";
  return String(Number(number.toPrecision(11)));
}

function chooseOperator(operator) {
  const inputValue = Number.parseFloat(currentInput);
  if (!Number.isFinite(inputValue)) {
    showMessage("That number doesn't look right.");
    return;
  }

  if (currentOperator && !waitingForNextValue) {
    const result = calculate(storedValue, inputValue, currentOperator);
    if (result === null) {
      showMessage("Cannot divide by zero.");
      currentInput = "0";
      storedValue = null;
      currentOperator = null;
      waitingForNextValue = false;
      updateExpression(" ");
      updateDisplay();
      return;
    }
    currentInput = formatResult(result);
    storedValue = result;
    updateDisplay();
  } else {
    storedValue = inputValue;
  }

  currentOperator = operator;
  waitingForNextValue = true;
  justCalculated = false;
  updateExpression(`${formatResult(storedValue)} ${operator}`);
  showMessage(" ");
}

function showAnswer() {
  if (!currentOperator || waitingForNextValue) return;

  const secondValue = Number.parseFloat(currentInput);
  const firstValue = storedValue;
  const operator = currentOperator;
  const result = calculate(firstValue, secondValue, operator);

  if (result === null) {
    showMessage("Cannot divide by zero.");
    currentInput = "Error";
    storedValue = null;
    currentOperator = null;
    waitingForNextValue = true;
    updateExpression(`${formatResult(firstValue)} ${operator} ${secondValue}`);
    updateDisplay();
    return;
  }

  updateExpression(`${formatResult(firstValue)} ${operator} ${formatResult(secondValue)} =`);
  currentInput = formatResult(result);
  storedValue = null;
  currentOperator = null;
  waitingForNextValue = false;
  justCalculated = true;
  showMessage(" ");
  updateDisplay();
}

function removeLastCharacter() {
  if (justCalculated || waitingForNextValue || currentInput === "Error") {
    currentInput = "0";
    justCalculated = false;
    waitingForNextValue = false;
  } else {
    currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
    if (currentInput === "-" || currentInput === "") currentInput = "0";
  }
  updateDisplay();
}

function handleKey(value, action) {
  if (action === "clear") clearCalculator();
  else if (action === "backspace") removeLastCharacter();
  else if (action === "equals") showAnswer();
  else if (["+", "−", "×", "÷"].includes(value)) chooseOperator(value);
  else if (/^\d$/.test(value) || value === ".") enterNumber(value);
}

// Give every calculator key its own click listener.
keys.forEach((key) => {
  key.addEventListener("click", () => {
    handleKey(key.dataset.value, key.dataset.action);
  });
});

// Keyboard support for desktop users.
document.addEventListener("keydown", (event) => {
  const keyMap = { "*": "×", "/": "÷", "-": "−" };

  if (/^\d$/.test(event.key) || event.key === ".") {
    enterNumber(event.key);
    event.preventDefault();
  } else if (["+", "-", "*", "/"].includes(event.key)) {
    chooseOperator(keyMap[event.key] || event.key);
    event.preventDefault();
  } else if (event.key === "Enter" || event.key === "=") {
    showAnswer();
    event.preventDefault();
  } else if (event.key === "Escape") {
    clearCalculator();
  } else if (event.key === "Backspace") {
    removeLastCharacter();
    event.preventDefault();
  }
});

updateDisplay();
