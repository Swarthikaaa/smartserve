import React, { useContext } from "react";
import { CartContext } from "../CartContext";
import "../main.css";

const foodsData = [
  { id: 1, name: "Burger", price: 50, image: "/images/burger.jpg" },
  { id: 2, name: "Pizza", price: 200, image: "/images/pizza.jpg" },
  { id: 3, name: "Sandwich", price: 80, image: "/images/sandwich.jpg" },
];

const Foods = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="foods-container">
      {foodsData.map((food) => (
        <div className="food-card" key={food.id}>
          <img src={food.image} alt={food.name} />
          <h2>{food.name}</h2>
          <p>₹{food.price}</p>
          <button onClick={() => addToCart(food)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Foods;
