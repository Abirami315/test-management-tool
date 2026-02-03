import React, { useState } from "react";

function TestScenario({ useCaseId, onClose, onSaved }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = async () => {
    if (!title.trim()) {
      alert("Scenario title required");
      return;
    }

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/test-scenarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        useCaseId,
        title,
        description,
      }),
    });

    const data = await res.json();
    onSaved(data);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Create Test Scenario</h2>

        <input
          type="text"
          placeholder="Scenario Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Scenario Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="modal-actions">
          <button className="cancel" onClick={onClose}>Cancel</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}

export default TestScenario;
