import { BrowserRouter, Routes, Route } from "react-router-dom";

import { BudgetProvider } from "./contexts/BudgetContext";

import MainLayout from "./layouts/MainLayout";

import Homepage from "./pages/Homepage";
import AboutUs from "./pages/AboutUs";
import ProductsList from "./pages/ProductsList";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <BudgetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Homepage />} />
            <Route path={"/about_us"} element={<AboutUs />}></Route>
            <Route path="/products_list">
              <Route index element={<ProductsList />} />
              <Route path=":id" element={<ProductDetail />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </BudgetProvider>
  );
}

export default App;
