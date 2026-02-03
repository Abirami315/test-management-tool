import React, { useEffect } from "react";

function ManualEpicDetails({ manualDetails, setFormData }) {

  // auto-generate epicId once
  useEffect(() => {
    if (!manualDetails.epicId) {
      const epicId = "EPIC-" + Date.now();
      setFormData((prev) => ({
        ...prev,
        manualDetails: {
          ...prev.manualDetails,
          epicId,
        },
      }));
    }
  }, [manualDetails.epicId, setFormData]);

  return (
    <div className="manual-epic-section">
      <h3>Epic Details</h3>

      <input
        type="text"
        placeholder="Epic ID"
        value={manualDetails.epicId}
        disabled
      />

      <input
        type="text"
        placeholder="Epic Name"
        value={manualDetails.epicName || ""}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            manualDetails: {
              ...prev.manualDetails,
              epicName: e.target.value,
            },
          }))
        }
      />

      <textarea
        placeholder="Epic Description"
        value={manualDetails.epicDescription || ""}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            manualDetails: {
              ...prev.manualDetails,
              epicDescription: e.target.value,
            },
          }))
        }
      />
    </div>
  );
}

export default ManualEpicDetails;
