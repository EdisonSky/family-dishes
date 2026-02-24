import { useState } from "react";
import DishForm from "../components/DishForm";
import DishCard from "../components/DishCard";

export default function DishList({ dishes, setDishes }) {
  const [editing, setEditing] = useState(null);

  function handleSave(dish) {
    if (editing) {
      setDishes(dishes.map((d) => (d.id === dish.id ? dish : d)));
    } else {
      setDishes([...dishes, dish]);
    }
    setEditing(null);
  }

  function handleDelete(id) {
    setDishes(dishes.filter((d) => d.id !== id));
    if (editing && editing.id === id) setEditing(null);
  }

  return (
    <div>
      <h2>My Dishes</h2>
      <DishForm
        onSave={handleSave}
        editingDish={editing}
        onCancel={() => setEditing(null)}
      />
      <div className="dish-grid">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        ))}
        {dishes.length === 0 && (
          <p className="empty">No dishes yet. Add one above!</p>
        )}
      </div>
    </div>
  );
}
