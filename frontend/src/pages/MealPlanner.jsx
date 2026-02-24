import MealSlot from "../components/MealSlot";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function MealPlanner({ dishes, mealPlan, setMealPlan }) {
  function generatePlan() {
    if (dishes.length === 0) return;
    const shuffled = [...dishes].sort(() => Math.random() - 0.5);
    const plan = {};
    DAYS.forEach((day, i) => {
      const count = 2 + Math.floor(Math.random() * 2);
      const dayDishes = [];
      for (let j = 0; j < count; j++) {
        dayDishes.push(shuffled[(i * 3 + j) % shuffled.length].id);
      }
      plan[day] = dayDishes;
    });
    setMealPlan(plan);
  }

  function handleAdd(day, dishId) {
    const current = mealPlan[day] || [];
    if (current.includes(dishId)) return;
    setMealPlan({ ...mealPlan, [day]: [...current, dishId] });
  }

  function handleRemove(day, dishId) {
    const current = mealPlan[day] || [];
    setMealPlan({ ...mealPlan, [day]: current.filter((id) => id !== dishId) });
  }

  function getDishes(day) {
    const ids = mealPlan[day] || [];
    return ids.map((id) => dishes.find((d) => d.id === id)).filter(Boolean);
  }

  return (
    <div>
      <h2>Weekly Meal Plan</h2>
      <button className="generate-btn" onClick={generatePlan} disabled={dishes.length === 0}>
        Generate Plan
      </button>
      {dishes.length === 0 && <p className="empty">Add some dishes first!</p>}
      <div className="meal-slots">
        {DAYS.map((day) => (
          <MealSlot
            key={day}
            day={day}
            assignedDishes={getDishes(day)}
            allDishes={dishes}
            onAdd={handleAdd}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}
