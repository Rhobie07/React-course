import { Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage/HomePage";
import { CheckOutPage } from "./pages/CheckoutPage/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage/OrdersPage";
import { TrackingPage } from "./pages/TrackingPage/TrackingPage";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<CheckOutPage />} />
      <Route path="orders" element={<OrdersPage />} />
      <Route path="tracking" element={<TrackingPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
