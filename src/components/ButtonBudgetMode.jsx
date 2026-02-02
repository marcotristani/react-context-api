import { useEffect, useState } from "react";
import { useBudget } from "../contexts/BudgetContext";

function ButtonBudgetMode() {
  const [stringButton, setStringButton] = useState("");

  const { budgetMode, setBudgetMode } = useBudget();

  useEffect(() => {
    if (budgetMode) {
      setStringButton("Disattiva Modalità Budget");
    } else {
      setStringButton("Attiva Modalità Budget");
    }
  }, [budgetMode]);

  return (
    <button onClick={() => setBudgetMode(!budgetMode)}>{stringButton}</button>
  );
}
export default ButtonBudgetMode;
