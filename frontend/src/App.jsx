import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import SUGGESTED_DISHES from "./data/suggestedDishes";
import DishList from "./pages/DishList";
import MealPlanner from "./pages/MealPlanner";
import GroceryList from "./pages/GroceryList";

const TABS = [
  { key: "dishes", label: "Dishes" },
  { key: "planner", label: "Meal Plan" },
  { key: "grocery", label: "Grocery List" },
];

export default function App() {
  const [tab, setTab] = useState("dishes");
  const [dishes, setDishes] = useLocalStorage("family-dishes", SUGGESTED_DISHES);
  const [mealPlan, setMealPlan] = useLocalStorage("family-meal-plan", {});

  return (
    <div className="app">
      <header>
        <h1>Family Dish Tracker</h1>
        <nav>
          {TABS.map((t) => (
            <button
              key={t.key}
              className={tab === t.key ? "active" : ""}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {tab === "dishes" && <DishList dishes={dishes} setDishes={setDishes} />}
        {tab === "planner" && (
          <MealPlanner dishes={dishes} mealPlan={mealPlan} setMealPlan={setMealPlan} />
        )}
        {tab === "grocery" && <GroceryList dishes={dishes} mealPlan={mealPlan} />}
      </main>
    </div>
  );
}
