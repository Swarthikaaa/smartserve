import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Foods from "./pages/Foods";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Payment from "./pages/Payment";

function App() {
  return (
    <Router>
      <header>
        <h1>SmartServe Food</h1>
        <nav>
          <Link to="/">Foods</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/payment">Payment</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Foods />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </Router>
  );
}

export default App;
