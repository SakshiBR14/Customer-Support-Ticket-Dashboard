import React, { useState } from "react";

function AddTicket({ addTicket }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Open");

  const handleAdd = () => {
    if (!title.trim()) return;
    addTicket(title, status);
    setTitle("");
    setStatus("Open");
  };

  return (
    <div className="add-section">
      <input
        type="text"
        placeholder="Enter ticket title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Open</option>
        <option>Pending</option>
        <option>Closed</option>
      </select>

      <button onClick={handleAdd}>Add Ticket</button>
    </div>
  );
}

export default AddTicket;
