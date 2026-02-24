export default function DishCard({ dish, onEdit, onDelete }) {
  return (
    <div className="dish-card">
      <h4>{dish.name}</h4>
      {dish.ingredients.length > 0 && (
        <ul>
          {dish.ingredients.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>
      )}
      <div className="card-actions">
        <button onClick={() => onEdit(dish)}>Edit</button>
        <button className="delete" onClick={() => onDelete(dish.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
