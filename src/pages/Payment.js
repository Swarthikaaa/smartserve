import React, { useContext, useState } from "react";
import { CartContext } from "../CartContext";
import "../main.css";

const Payment = () => {
  const { cartItems, placeOrder } = useContext(CartContext);
  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [paid, setPaid] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }
    // Here you can add real payment API integration
    placeOrder(); // move items to orders
    setPaid(true);
  };

  return (
    <div className="payment-container">
      <h2>Payment</h2>
      {paid ? (
        <p>Payment successful! Your order has been placed.</p>
      ) : (
        <form onSubmit={handlePayment}>
          <input
            type="text"
            placeholder="Name on Card"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Card Number"
            value={card}
            required
            onChange={(e) => setCard(e.target.value)}
          />
          <button type="submit">Pay Now</button>
        </form>
      )}
    </div>
  );
};

export default Payment;
