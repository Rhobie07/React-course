import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage/HomePage";
import { CheckOutPage } from "./pages/CheckoutPage/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage/OrdersPage";
import { TrackingPage } from "./pages/TrackingPage/TrackingPage";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchApp = async () => {
      const response = await axios.get("/api/cart-items?expand=product");
      setCart(response.data);
    };

    fetchApp();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="checkout" element={<CheckOutPage cart={cart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
      <Route
        path="tracking/:orderId/:productId"
        element={<TrackingPage cart={cart} />}
      />
      <Route path="*" element={<NotFoundPage cart={cart} />} />
    </Routes>
  );
}

export default App;
