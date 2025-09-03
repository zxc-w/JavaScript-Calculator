import "./App.css";
import { useState } from "react";

function App() {
  const [formula, setFormula] = useState("0");
  const [display, setDisplay] = useState("0");
  const [evaluated, setEvaluated] = useState(false);

  function handleClear() {
    setFormula("0");
    setDisplay("0");
    setEvaluated(false);
  }

  function handleInput(e) {
    let input = e.target.textContent;

    if (evaluated) {
      setFormula(input);
      setDisplay(input);
      setEvaluated(false);
    } else {
      if (input == "0" && display == "0") return;

      if (display == "0" || /[+\-*/]/.test(display)) setDisplay(input);
      else setDisplay(display + input);

      setFormula(formula == "0" ? input : formula + input);
    }
  }

  function handleDecimal() {
    if (evaluated) {
      setFormula("0.");
      setDisplay("0.");
      setEvaluated(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay(display + ".");
      setFormula(formula + ".");
    }
  }

  function handleOperator(e) {
    let op = e.target.textContent.replace("x", "*");

    if (evaluated) {
      setFormula(display + op);
      setDisplay(op);
      setEvaluated(false);
      return;
    }

    if (/[+\-*/]$/.test(formula)) {
      if (op == "-" && !/[-]$/.test(formula)) setFormula(formula + op);
      else {
        setFormula(formula.replace(/[+\-*/]+$/, "") + op);
      }
    } else setFormula(formula + op);

    setDisplay(op);
  }

  function handleEquals() {
    let result = eval(formula);
    result = Math.round(result * 1e4) / 1e4;
    setDisplay(result.toString());
    setFormula(formula + "=" + result);
    setEvaluated(true);
  }

  return (
    <div id="calculator">
      <div id="screen">{formula}</div>
      <div id="display">{display}</div>
      <div id="buttons">
        <button id="clear" onClick={handleClear}>
          AC
        </button>
        <button id="divide" onClick={handleOperator}>
          /
        </button>
        <button id="seven" onClick={handleInput}>
          7
        </button>
        <button id="eight" onClick={handleInput}>
          8
        </button>
        <button id="nine" onClick={handleInput}>
          9
        </button>
        <button id="multiply" onClick={handleOperator}>
          x
        </button>
        <button id="four" onClick={handleInput}>
          4
        </button>
        <button id="five" onClick={handleInput}>
          5
        </button>
        <button id="six" onClick={handleInput}>
          6
        </button>
        <button id="subtract" onClick={handleOperator}>
          -
        </button>
        <button id="one" onClick={handleInput}>
          1
        </button>
        <button id="two" onClick={handleInput}>
          2
        </button>
        <button id="three" onClick={handleInput}>
          3
        </button>
        <button id="add" onClick={handleOperator}>
          +
        </button>
        <button id="zero" onClick={handleInput}>
          0
        </button>
        <button id="decimal" onClick={handleDecimal}>
          .
        </button>
        <button id="equals" onClick={handleEquals}>
          =
        </button>
      </div>
    </div>
  );
}

export default App;
