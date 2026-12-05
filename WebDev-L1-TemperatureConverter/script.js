const form = document.querySelector("#converter-form");
const temperatureInput = document.querySelector("#temperature");
const unitSelect = document.querySelector("#unit");
const inputMessage = document.querySelector("#input-message");
const resultHint = document.querySelector("#result-hint");

const resultFields = {
  C: document.querySelector("#celsius-result"),
  F: document.querySelector("#fahrenheit-result"),
  K: document.querySelector("#kelvin-result")
};

function showMessage(message) {
  inputMessage.textContent = message;
  temperatureInput.setAttribute("aria-invalid", message ? "true" : "false");
}

function clearResults() {
  Object.values(resultFields).forEach((field) => {
    field.textContent = "—";
  });
  resultHint.textContent = "Your converted temperatures will appear here.";
}

function readTemperature() {
  const rawValue = temperatureInput.value.trim();

  if (rawValue === "") {
    return { error: "Please enter a temperature value." };
  }

  const value = Number(rawValue);
  if (!Number.isFinite(value)) {
    return { error: "Enter a valid number, for example 25 or -10.5." };
  }

  return { value };
}

function toCelsius(value, unit) {
  if (unit === "F") return (value - 32) * 5 / 9;
  if (unit === "K") return value - 273.15;
  return value;
}

function formatTemperature(value) {
  const rounded = Math.abs(value) < 0.0000001 ? 0 : value;
  return rounded.toFixed(2);
}

function validateInput() {
  const reading = readTemperature();

  if (reading.error) {
    showMessage(reading.error);
    clearResults();
    return false;
  }

  const celsius = toCelsius(reading.value, unitSelect.value);
  if (celsius < -273.15) {
    showMessage("That temperature is below absolute zero. Please enter a higher value.");
    clearResults();
    return false;
  }

  showMessage("");
  return true;
}

temperatureInput.addEventListener("input", () => {
  // Check the value as it changes; the button is still used to convert it.
  validateInput();
});

unitSelect.addEventListener("change", () => {
  if (temperatureInput.value.trim() !== "") {
    validateInput();
  } else {
    showMessage("");
    clearResults();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateInput()) return;

  const value = Number(temperatureInput.value.trim());
  const inputUnit = unitSelect.value;
  const celsius = toCelsius(value, inputUnit);
  const fahrenheit = (celsius * 9 / 5) + 32;
  const kelvin = celsius + 273.15;

  resultFields.C.textContent = formatTemperature(celsius);
  resultFields.F.textContent = formatTemperature(fahrenheit);
  resultFields.K.textContent = formatTemperature(kelvin);

  const unitName = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };
  resultHint.textContent = `Converted from ${unitName[inputUnit]}.`;
});
