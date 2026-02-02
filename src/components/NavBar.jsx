import { Link, NavLink } from "react-router-dom";
import { FaHome } from "react-icons/fa";

import ButtonBudgetMode from "./ButtonBudgetMode";

function NavBar() {
  return (
    <nav className="navbar">
      <Link to={"/"}>
        <FaHome />
      </Link>
      <ul>
        <NavLink to={"/about_us"}>
          <li>Chi Siamo</li>
        </NavLink>
        <NavLink to={"/products_list"}>
          <li>Prodotti</li>
        </NavLink>
      </ul>
      <ButtonBudgetMode />
    </nav>
  );
}

export default NavBar;
