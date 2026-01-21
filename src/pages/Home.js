import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/api/foods/")
      .then(res => setFoods(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1>Our Menu</h1>
      <div className="foods">
        {foods.map(food => (
          <div className="card" key={food.id}>
            <img src={`/images/${food.image}`} alt={food.title} />
            <h3>{food.title}</h3>
            <p>₹{food.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
