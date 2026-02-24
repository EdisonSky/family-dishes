import { useState, useEffect } from "react";

export default function DishForm({ onSave, editingDish, onCancel }) {
  const [name, setName] = useState("");
  const [ingredientInput, setIngredientInput] = useState("");

  useEffect(() => {
    if (editingDish) {
      setName(editingDish.name);
      setIngredientInput(editingDish.ingredients.join(", "));
    } else {
      setName("");
      setIngredientInput("");
    }
  }, [editingDish]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const ingredients = ingredientInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      id: editingDish ? editingDish.id : Date.now(),
      name: trimmedName,
      ingredients,
    });

    setName("");
    setIngredientInput("");
  }

  return (
    <form className="dish-form" onSubmit={handleSubmit}>
      <h3>{editingDish ? "Edit Dish" : "Add a Dish"}</h3>
      <input
        type="text"
        placeholder="Dish name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Ingredients (comma-separated)"
        value={ingredientInput}
        onChange={(e) => setIngredientInput(e.target.value)}
      />
      <div className="form-buttons">
        <button type="submit">{editingDish ? "Update" : "Add Dish"}</button>
        {editingDish && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
