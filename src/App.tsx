import { Outlet, Route, Routes, useNavigate } from "react-router-dom";

import IndexPage from "@/pages/orders";
import CustomersPage from "./pages/customers";
import ProductsPage from "./pages/products";
import { Provider } from "./provider";

function App() {
  return (
    <Provider>
      <Outlet/>
    </Provider>
  );
}

export default App;
