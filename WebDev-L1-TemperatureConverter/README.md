# Temperature Converter Website

## About the Project

A simple temperature converter built as part of the **OASIS INFOBYTE Web Development and Designing Internship – Level 1, Task 3**.

Enter a temperature, choose its original unit, and convert it into Celsius, Fahrenheit and Kelvin. All three results are displayed together.

## Features

- Accepts positive, negative and decimal values.
- Unit selector for Celsius, Fahrenheit and Kelvin.
- Converts the entered value into all three temperature scales.
- Conversion starts when the Convert button is clicked.
- Checks input while typing and displays helpful validation messages.
- Rejects empty and non-numeric values.
- Prevents temperatures below absolute zero.
- Responsive layout for desktop and mobile screens.
- Clear labels and accessible error/result messages.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
WebDev-L1-TemperatureConverter/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/premchandshive/OIBSIP.git
   ```

2. Open the project directory:

   ```bash
   cd OIBSIP/WebDev-L1-TemperatureConverter
   ```

3. Open `index.html` in your browser. You can also open the folder in Visual Studio Code and use the Live Server extension.

No installation or build step is required.

## Conversion Formulas

- Celsius to Fahrenheit: `(°C × 9/5) + 32`
- Fahrenheit to Celsius: `(°F − 32) × 5/9`
- Celsius to Kelvin: `°C + 273.15`
- Kelvin to Celsius: `K − 273.15`

The converter first changes the entered value to Celsius, then calculates the Fahrenheit and Kelvin values from Celsius.

## Validation

The converter checks that a value has been entered and that it is a valid finite number. It also checks the equivalent Celsius temperature and displays an error if the value is below absolute zero (`−273.15 °C`, equivalent to `−459.67 °F` or `0 K`).

## Internship Details

- **Organization:** OASIS INFOBYTE
- **Internship:** Web Development and Designing
- **Level:** Level 1
- **Task:** Task 3 – Temperature Converter Website

## Author

**Prem Chandanshive**

- GitHub: [premchandshive](https://github.com/premchandshive)

---

Add screenshots of the finished website to the `screenshots/` folder before submitting.
