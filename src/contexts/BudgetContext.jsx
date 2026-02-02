import { useContext, createContext } from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const BudgetContext = createContext();

const endpoint = "https://fakestoreapi.com/products";

function BudgetProvider({ children }) {
  const [productsList, setProductsList] = useState([]);

  const [productsListBudgetFilter, setProductsListBudgetFilter] = useState([]);

  const [budgetMode, setBudgetMode] = useState(false);

  function fetchProductsList() {
    axios
      .get(endpoint)
      .then((response) => setProductsList(response.data))
      .catch((error) => {
        alert(error.message);
      });
  }

  useEffect(fetchProductsList, []);

  useEffect(() => {
    budgetMode
      ? setProductsListBudgetFilter(
          productsList.filter((product) => product.price <= 30),
        )
      : setProductsListBudgetFilter(productsList);
  }, [budgetMode, productsList]);

  return (
    <BudgetContext.Provider
      value={{ budgetMode, setBudgetMode, productsListBudgetFilter }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

function useBudget() {
  const context = useContext(BudgetContext);
  return context;
}

export { BudgetProvider, useBudget };
