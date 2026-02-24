export default function MealSlot({ day, assignedDishes, allDishes, onAdd, onRemove }) {
  return (
    <div className="meal-slot">
      <strong>{day}</strong>
      <div className="meal-dishes">
        {assignedDishes.length === 0 && <span className="meal-empty">No dishes</span>}
        {assignedDishes.map((dish) => (
          <span key={dish.id} className="meal-tag">
            {dish.name}
            <button className="remove-tag" onClick={() => onRemove(day, dish.id)}>×</button>
          </span>
        ))}
      </div>
      {allDishes.length > 0 && (
        <select
          value=""
          onChange={(e) => onAdd(day, e.target.value.match(/^\d+$/) ? Number(e.target.value) : e.target.value)}
        >
          <option value="" disabled>+ Add…</option>
          {allDishes
            .filter((d) => !assignedDishes.some((a) => a.id === d.id))
            .map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
        </select>
      )}
    </div>
  );
}
