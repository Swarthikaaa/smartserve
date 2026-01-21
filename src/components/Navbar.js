import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header>
      <h1>Food Delivery</h1>
      <nav>
        <Link to="/">Foods</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/payment">Payment</Link>
      </nav>
    </header>
  );
};

export default Navbar;
