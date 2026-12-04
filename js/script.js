// number buttons
// const btn0 = document.querySelector("#btn0");
// const btn1 = document.querySelector("#btn1");
// const btn2 = document.querySelector("#btn2");
// const btn3 = document.querySelector("#btn3");
// const btn4 = document.querySelector("#btn4");
// const btn5 = document.querySelector("#btn5");
// const btn6 = document.querySelector("#btn6");
// const btn7 = document.querySelector("#btn7");
// const btn8 = document.querySelector("#btn8");
// const btn9 = document.querySelector("#btn9");

// // functional buttons
// const btnAc = document.querySelector("#btnAc");
// const btnMultiply = document.querySelector("#btnMultiply");
// const btnDivide = document.querySelector("#btnDivide");
// const btnEqual = document.querySelector("#btnEqual");
// const btnSubtract = document.querySelector("#btnSubtract");
// const btnAdd = document.querySelector("#btnAdd");

// display
const displayOperand = document.querySelector("#display");
const displayOperator = document.querySelector("#display_operator");
const displayResult = document.querySelector("#result");

let operand = "";
let operator = "";
let result = "";

const appendNumber = (num) => {
  displayOperand.value += num;
};

const chooseOperator = (op) => {
  operand = displayOperand.value;
  if (displayOperand.value && displayOperator.value) {
    calculate(displayOperator.value);
  } else if (displayOperand.value) {
    displayResult.value = operand;
  }
  operator = op;
  displayOperand.value = "";
  displayOperator.value = operator;
};

const calculate = (operatorValue = "") => {
  const nextOperand = displayOperand.value;
  let result = displayResult.value;

  if (operator == "+") {
    result = parseFloat(result) + parseFloat(nextOperand);
    console.log(result);
  } else if (operator == "-") {
    result = parseFloat(result) - parseFloat(nextOperand);
  } else if (operator == "*") {
    result = parseFloat(result) * parseFloat(nextOperand);
  } else if (operator == "/") {
    result = parseFloat(result) / parseFloat(nextOperand);
  }

  if (!Number.isInteger(result)) {
    displayResult.value = result.toFixed(12);
    displayOperand.value = "";
    displayOperator.value = "";
  } else {
    displayResult.value = result;
    displayOperand.value = "";
    displayOperator.value = "";
  }
};

const deleteLastDigit = () => {
  display.value = display.value.slice(0, -1);
};

const clearDisplay = () => {
  displayOperand.value = "";
  operator = "";
  displayOperator.value = "";
  displayResult.value = "";
};

// event listeners for number buttons
document.addEventListener("keydown", (e) => {
  const key = e.key;

  const btn = document.querySelector(`[data-key="${key}"]`);

  if (btn) {
    btn.classList.add("pressed");

    document.addEventListener("keyup", () => {
      btn.classList.remove("pressed");
    });
    // setTimeout(() => {
    //   btn.classList.remove("pressed");
    // }, 150);
  }

  // Number keys (0-9)
  if ((key >= "0" && key <= "9") || key == ".") {
    appendNumber(key);
  }

  // Operation keys (+, -, *, /)
  if (key == "+") {
    chooseOperator(key);
  } else if (key == "-") {
    chooseOperator(key);
  } else if (key == "*") {
    chooseOperator(key);
  } else if (key == "/") {
    chooseOperator(key);
  }

  // Calculate the result if Enter key or = key is pressed
  else if (key == "Enter" || key == "=") {
    calculate();
  }

  // delete the last digit if backspace key is pressed
  else if (key == "Backspace") {
    deleteLastDigit();
  }

  // clear the display if Escape key is pressed
  else if (key == "Escape") {
    clearDisplay();
  }
});
