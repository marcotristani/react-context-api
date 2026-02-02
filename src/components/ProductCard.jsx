import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const { id, title, price, image, category } = product;
  return (
    <div>
      <h1>{title}</h1>
      <p>{price}</p>
      <img src={image} alt={title} />
      <Link to={`/products_list/${id}`}>vai al dettaglio</Link>
      <p>{category}</p>
    </div>
  );
}
export default ProductCard;
