import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";

import NavBar from "../components/NavBar";
function MainLayout() {
  return (
    <>
      <header>
        <NavBar />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Sono il footer</footer>
    </>
  );
}

export default MainLayout;
