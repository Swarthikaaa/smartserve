import React, { createContext, useState } from "react";

// Create the context
export const CartContext = createContext();

// Provider component
export const CartProvider = ({ children }) => {
  // Cart items state
  const [cartItems, setCartItems] = useState([]);

  // Orders state
  const [orders, setOrders] = useState([]);

  // Add item to cart
  const addToCart = (food) => {
    setCartItems([...cartItems, food]);
  };

  // Remove item from cart by index
  const removeFromCart = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  // Place order (move all cart items to orders and clear cart)
  const placeOrder = () => {
    if (cartItems.length > 0) {
      setOrders([...orders, ...cartItems]);
      setCartItems([]); // clear cart after placing order
    }
  };

  // Provide all states and functions to the children
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        orders,
        placeOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
