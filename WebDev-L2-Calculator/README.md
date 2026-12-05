# Calculator

## About the Project

A browser-based calculator created for the **OASIS INFOBYTE Web Development and Designing Internship – Level 2, Task 1**.

The calculator handles everyday arithmetic through a simple button interface. It supports chained operations, keyboard input and basic error handling.

## Features

- Display for the current input and calculated result.
- Number buttons from 0 to 9 and a decimal point.
- Addition, subtraction, multiplication and division.
- Equals button to calculate the answer.
- Clear button to reset the calculator.
- Backspace button to remove the last entered character.
- Friendly error message when dividing by zero.
- Sequential operations without clearing the display.
- CSS Grid button layout.
- JavaScript event listeners; no inline `onclick` attributes.
- Keyboard support for numbers, operators, Enter, Escape and Backspace.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
WebDev-L2-Calculator/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

## How to Run

1. Clone the OIBSIP repository:

   ```bash
   git clone https://github.com/premchandshive/OIBSIP.git
   ```

2. Open the project folder:

   ```bash
   cd OIBSIP/WebDev-L2-Calculator
   ```

3. Open `index.html` in your browser, or use the Live Server extension in Visual Studio Code.

No additional packages or build tools are needed.

## Calculation Logic

The calculator uses JavaScript variables to keep the first value, selected operator and next value. A `switch` statement performs the selected arithmetic operation. It does not use `eval()`.

## Internship Details

- **Organization:** OASIS INFOBYTE
- **Internship:** Web Development and Designing
- **Level:** Level 2
- **Task:** Task 1 – Calculator

## Author

**Prem Chandanshive**

- GitHub: [premchandshive](https://github.com/premchandshive)

---

Add screenshots of the working calculator to the `screenshots/` folder before submitting.
