// src/pages/PTOCalendar.jsx
import { useState } from "react";

export default function PTOCalendar() {
  const [items, setItems] = useState([
    { id: 1, date: "2025-09-15", type: "PTO", hours: 8, note: "Vacation" },
    { id: 2, date: "2025-09-22", type: "Sick", hours: 4, note: "Doctor visit" },
  ]);

  return (
    <div>
      <h3>PTO Calendar</h3>
      <ul>
        {items.map(x => (
          <li key={x.id}>
            {x.date} — {x.type} — {x.hours}h {x.note ? `(${x.note})` : ""}
          </li>
        ))}
      </ul>
      {/* Later: replace with a calendar library and API-backed data */}
    </div>
  );
}
