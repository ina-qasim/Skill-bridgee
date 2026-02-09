import React, { useEffect, useState } from "react";

const Effect = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setTodos(data.products));
  }, []);

  return (
    <div>
      <h2>SideEffect</h2>

      <div className="recipes-container">
        {todos.map((todo) => (
          <div className="recipe-card" key={todo.id}>
            <img src={todo.thumbnail} alt={todo.title} />
            <p>{todo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Effect;

