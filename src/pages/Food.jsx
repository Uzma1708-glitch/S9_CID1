import { useState } from "react";

export default function Food() {
  const [food, setFood] = useState("");
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getRecipe() {
    if (!food) return;

    setLoading(true);
    setMeal(null);

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${food}`
      );

      const data = await res.json();

      if (data.meals) {
        setMeal(data.meals[0]);
      } else {
        alert("Recipe not found");
      }
    } catch (err) {
      alert("Error fetching recipe");
    }

    setLoading(false);
  }

  return (
    <div className="page">
      <h2>🍽 Live Food Recipe Finder</h2>

      <input
        type="text"
        placeholder="Enter food name (eg: biryani, chicken)"
        value={food}
        onChange={(e) => setFood(e.target.value)}
      />

      <button onClick={getRecipe}>Get Recipe</button>

      {loading && <p style={{ marginTop: "20px" }}>Loading...</p>}

      {meal && (
        <div className="result">
          <h3>{meal.strMeal}</h3>

          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            style={{
              width: "200px",
              borderRadius: "12px",
              margin: "15px 0"
            }}
          />

          <p><b>Category:</b> {meal.strCategory}</p>
          <p><b>Area:</b> {meal.strArea}</p>
          <p><b>Instructions:</b> {meal.strInstructions}</p>
        </div>
      )}
    </div>
  );
}