import { useBudget } from "../contexts/BudgetContext";
import ProductCard from "../components/ProductCard";

function ProductsList() {
  const { productsListBudgetFilter } = useBudget();
  return (
    <ul>
      {productsListBudgetFilter.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}

export default ProductsList;
