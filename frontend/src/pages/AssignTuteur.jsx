import React, { useState } from "react";
import { assignTuteur } from "../api/project";

const AssignTuteur = () => {
  const [projectId, setProjectId] = useState("");
  const [tuteurId, setTuteurId] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = { projectId, tuteurId };
      const res = await assignTuteur(data);

      setMessage("✅ Tuteur assigned successfully");
    } catch (err) {
      setMessage("❌ Error assigning tuteur");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Assign Tuteur</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Project ID:</label>
          <input
            type="text"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
          />
        </div>

        <div>
          <label>Tuteur ID:</label>
          <input
            type="text"
            value={tuteurId}
            onChange={(e) => setTuteurId(e.target.value)}
          />
        </div>

        <button type="submit">Assign</button>
      </form>

      <p>{message}</p>
    </div>
  );
};

export default AssignTuteur;