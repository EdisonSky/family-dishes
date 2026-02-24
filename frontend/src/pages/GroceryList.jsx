import { useState, useMemo, useEffect } from "react";

export default function GroceryList({ dishes, mealPlan }) {
  const [checked, setChecked] = useState({});
  const [editedItems, setEditedItems] = useState([]);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState("");
  const [sendStatus, setSendStatus] = useState(null);

  const ingredients = useMemo(() => {
    const counts = {};
    Object.values(mealPlan).forEach((dishIds) => {
      const ids = Array.isArray(dishIds) ? dishIds : [dishIds];
      ids.forEach((dishId) => {
        const dish = dishes.find((d) => d.id === dishId);
        if (!dish) return;
        dish.ingredients.forEach((ing) => {
          const key = ing.toLowerCase();
          if (!counts[key]) counts[key] = { name: ing, count: 0 };
          counts[key].count += 1;
        });
      });
    });
    return Object.values(counts).sort((a, b) => a.name.localeCompare(b.name, "zh"));
  }, [dishes, mealPlan]);

  useEffect(() => {
    setEditedItems(ingredients.map((item) => ({ ...item })));
  }, [ingredients]);

  function toggle(name) {
    setChecked((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  function updateItemName(index, newName) {
    setEditedItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], name: newName };
      return next;
    });
  }

  function deleteItem(index) {
    setEditedItems((prev) => prev.filter((_, i) => i !== index));
  }

  function addItem() {
    setEditedItems((prev) => [...prev, { name: "", count: 1 }]);
  }

  async function handleEmailSend() {
    if (!email) return;
    setSendStatus(null);
    try {
      const res = await fetch("/api/send-grocery-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          items: editedItems.filter((i) => i.name.trim()),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSendStatus("success");
      } else {
        setSendStatus(data.error || "Failed to send");
      }
    } catch {
      setSendStatus("Network error");
    }
  }

  if (editedItems.length === 0 && ingredients.length === 0) {
    return (
      <div>
        <h2>Grocery List</h2>
        <p className="empty">No meal plan yet. Generate a weekly plan first.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Grocery List</h2>

      <div className="action-buttons no-print">
        <button onClick={() => window.print()}>Print</button>
        <button onClick={() => { setShowEmailModal(true); setSendStatus(null); }}>
          Email
        </button>
      </div>

      <ul className="grocery-list">
        {editedItems.map(({ name, count }, index) => (
          <li key={index} className={checked[name] ? "checked" : ""}>
            <label>
              <input
                type="checkbox"
                checked={!!checked[name]}
                onChange={() => toggle(name)}
              />
              <input
                type="text"
                className="inline-edit"
                value={name}
                onChange={(e) => updateItemName(index, e.target.value)}
              />
              {count > 1 && <span className="badge">x{count}</span>}
            </label>
            <button
              className="delete-item no-print"
              onClick={() => deleteItem(index)}
            >
              &times;
            </button>
          </li>
        ))}
      </ul>

      <button className="add-item-btn no-print" onClick={addItem}>
        + Add Item
      </button>

      {showEmailModal && (
        <div className="modal-overlay" onClick={() => setShowEmailModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Email Grocery List</h3>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="modal-buttons">
              <button onClick={handleEmailSend}>Send</button>
              <button onClick={() => setShowEmailModal(false)}>Cancel</button>
            </div>
            {sendStatus === "success" && (
              <p className="status-success">Sent successfully!</p>
            )}
            {sendStatus && sendStatus !== "success" && (
              <p className="status-error">{sendStatus}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
