import React, { useContext } from "react";
import { CartContext } from "../CartContext";
import "../main.css";

const Orders = () => {
  const { orders } = useContext(CartContext);

  return (
    <div className="foods-container">
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        orders.map((item, idx) => (
          <div className="food-card" key={idx}>
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
            <p>₹{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
