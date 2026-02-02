import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function ProductDetailCard({ singleProduct }) {
  const { id, title, price, category, image, description } = singleProduct;
  const navigate = useNavigate();

  return (
    <div>
      <h6>{title}</h6>
      <p>{`${price} $ `}</p>
      <img src={image} alt={title} />
      <p>{description}</p>
      <p>{category}</p>
      <Link to={"/products_list"}>Torna al listato</Link>
    </div>
  );
}

export default ProductDetailCard;
