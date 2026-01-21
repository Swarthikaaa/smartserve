import React, { useContext } from "react";
import { CartContext } from "../CartContext";
import "../main.css";

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="foods-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        cartItems.map((item, idx) => (
          <div className="food-card" key={idx}>
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
            <p>₹{item.price}</p>
            <button onClick={() => removeFromCart(idx)}>Remove</button>
          </div>
        ))
      )}
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
