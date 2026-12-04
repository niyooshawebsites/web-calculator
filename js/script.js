// number buttons
const btn1 = document.querySelector("#btn1");
const btn2 = document.querySelector("#btn2");
const btn3 = document.querySelector("#btn3");
const btn4 = document.querySelector("#btn4");
const btn5 = document.querySelector("#btn5");
const btn6 = document.querySelector("#btn6");
const btn7 = document.querySelector("#btn7");
const btn8 = document.querySelector("#btn8");
const btn9 = document.querySelector("#btn9");

// functional buttons
const btnAc = document.querySelector("#btnAc");
const btnMultiply = document.querySelector("#btnMultiply");
const btnDivide = document.querySelector("#btnDivide");
const btnEqual = document.querySelector("#btnEqual");
const btnSubtract = document.querySelector("#btnSubtract");
const btnAdd = document.querySelector("#btnAdd");

// display
const display = document.querySelector("#display");

let firstOperand = null;
let operator = null;

const appendNumber = (num) => {
  display.value += num;
};

const chooseOperator = (op) => {
  firstOperand = display.value;
  operator = op;
  display.value = "";
};

const calculate = () => {
  const secondOperand = display.value;
  let result;

  if (operator == "+") {
    result = parseFloat(firstOperand) + parseFloat(secondOperand);
    console.log(result);
  } else if (operator == "-") {
    result = parseFloat(firstOperand) - parseFloat(secondOperand);
  } else if (operator == "*") {
    result = parseFloat(firstOperand) * parseFloat(secondOperand);
  } else if (operator == "/") {
    result = parseFloat(firstOperand) / parseFloat(secondOperand);
  }

  if (!Number.isInteger(result)) {
    display.value = result.toFixed(12);
  } else {
    display.value = result;
  }

  //   display.value = result;
};

const deleteLastDigit = () => {
  display.value = display.value.slice(0, -1);
};

const clearDisplay = () => {
  display.value = "";
  firstOperand = null;
  operator = null;
};

// event listeners for number buttons
document.addEventListener("keydown", (e) => {
  const key = e.key;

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
