import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { CartProvider } from "./CartContext";

import Foods from "./pages/Foods";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Payment from "./pages/Payment";

import Layout from "./components/Layout"; // Added
import "./main.css"; // Make sure main.css is in src/

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Foods />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </Layout>
      </Router>
    </CartProvider>
  </React.StrictMode>
);
