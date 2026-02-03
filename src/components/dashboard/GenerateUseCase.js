import React, { useEffect, useState } from "react";
//import { useNavigate } from "react-router-dom";
//import { useParams } from "react-router-dom";
import "./GenerateUseCase.css";

function UseCasePage() {

  const [useCaseId, setUseCaseId] = useState("");
  const [useCaseName, setUseCaseName] = useState("");
  const [module, setModule] = useState("");
  const [description, setDescription] = useState("");
  const [testCases, setTestCases] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [showUseCaseModal, setShowUseCaseModal] = useState(false);
  const [showAddedUseCaseModal, setShowAddedUseCaseModal] = useState(false);

  const [selectedTestCases, setSelectedTestCases] = useState([]);
  const [addedUseCases, setAddedUseCases] = useState([]);

  const [newRows, setNewRows] = useState([]);
  //const navigate = useNavigate();

  // Auto-generate Use Case ID
  useEffect(() => {
    setUseCaseId(`UC-${Date.now()}`);
  }, []);

  useEffect(() => {
    setSelectedTestCases([]);
  }, [module]);

  const generateUseCase = async () => {
    if (!useCaseName || !module) {
      alert("Use Case Name and Module are mandatory");
      return;
    }
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:5000/testcases/module/${module}`);
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

      const data = await res.json();
      let normalizedTestCases = [];
      if (Array.isArray(data)) normalizedTestCases = data;
      else if (Array.isArray(data.tests)) normalizedTestCases = data.tests;
      else normalizedTestCases = [];

      setTestCases(normalizedTestCases);
      setShowModal(true);
    } catch (err) {
      console.error("Failed to fetch test cases:", err);
      setTestCases([]);
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  const toggleTestCase = (testCase) => {
    setSelectedTestCases((prev) => {
      const exists = prev.find((tc) => tc._id === testCase._id);
      if (exists) return prev.filter((tc) => tc._id !== testCase._id);
      return [...prev, testCase];
    });
  };

  const handleAddUseCase = () => {
    if (!useCaseName || !module) {
      alert("Use Case Name and Module are mandatory");
      return;
    }

    const newUseCase = {
      id: useCaseId,
      name: useCaseName,
      module,
      testCases: [...selectedTestCases, ...newRows], // include custom rows
    };

    setAddedUseCases((prev) => [...prev, newUseCase]);

    // Reset for next
    setUseCaseId(`UC-${Date.now()}`);
    setUseCaseName("");
    setModule("");
    setDescription("");
    setTestCases([]);
    setSelectedTestCases([]);
    setShowUseCaseModal(false);
    setShowAddedUseCaseModal(true);
    setNewRows([]);
  };

  const handleBackFromSummary = () => {
    setShowUseCaseModal(false);
    setShowModal(true);
  };

  const handleBackFromAdded = () => {
    setShowAddedUseCaseModal(false);
    setShowUseCaseModal(true);
  };

  /*const addNewRow = () => {
    const row = {
      tempId: Date.now(),
      testCaseId: "",
      title: "",
      expectedResult: "",
    };
    setNewRows((prev) => [...prev, row]);
  }; */
  const addEmptyRow = (useCaseId) => {
    setAddedUseCases(prev =>
      prev.map(uc =>uc.id === useCaseId? {
      ...uc, testCases: [
      ...uc.testCases, { testCaseId: "", title: "", expectedResult: "" }]
    } 
    : uc ));
  };

const saveUseCase = (useCaseId) => {
  const useCaseToSave = addedUseCases.find(uc => uc.id === useCaseId);

  if (!useCaseToSave) {
    alert("Use case not found");
    return;
  }
  console.log("Saving Use Case:", useCaseToSave);

  // Later you can replace this with an API call
  // fetch("/api/usecases", { method: "POST", body: JSON.stringify(useCaseToSave) })
  alert(`Use Case ${useCaseId} saved successfully`);
};

  return (
    <div className="usecase-page">
      <div className="usecase-form-container">
        <h2 className="page-title">Create Use Case</h2>

        <div className="form-group">
            <label>Use Case ID</label>
            <input value={useCaseId} disabled />
          </div>

          <div className="form-group">
            <label>Use Case Name</label>
            <input
              placeholder="e.g. Login with valid credentials"
              value={useCaseName}
              onChange={(e) => setUseCaseName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Module</label>
            <input
              placeholder="e.g. login"
              value={module}
              onChange={(e) => setModule(e.target.value)}
            />
          </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="Describe the flow of the use case..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="button-wrapper">
          <button className="primary-btn" onClick={generateUseCase}>
            {loading ? "Generating..." : "Fetch Test Scenarios"}
          </button>
        </div>
      </div>

      {/* Modal 1: Fetched Test Scenario*/}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content short-modal">
            <div className="modal-header">
              <h3>Generated Test Scenarios</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>

            {testCases.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Select</th>
                    <th>S.No.</th>
                    <th>Scenario ID</th>
                    <th>Title</th>
                    <th>Expected Result</th>
                  </tr>
                </thead>
                <tbody>
                  {testCases.map((tc, index) => (
                    <tr key={tc._id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedTestCases.some(s => s._id === tc._id)}
                          onChange={() => toggleTestCase(tc)}
                        />
                      </td>
                      <td>{index + 1}</td>
                      <td>{tc.testCaseId}</td>
                      <td>{tc.title}</td>
                      <td>{tc.expectedResult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p>No test cases found for this module.</p>}

            <div className="modal-footer">
              <button
                className="primary-btn"
                onClick={() => {
                  setShowModal(false);
                  setShowUseCaseModal(true); }}> 
                  Next: Selected Summary
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Use Case Summary */}
      {showUseCaseModal && (
        <div className="modal-overlay">
          <div className="modal-content short-modal">
            <div className="modal-header">
              <h3>Summary</h3>
              <button className="close-btn" onClick={handleBackFromSummary}>✕</button>
            </div>
            <div className="modal-body">

            <p><strong>Use Case ID:</strong> {useCaseId}</p>
            <p><strong>Name:</strong> {useCaseName}</p>
            <p><strong>Module:</strong> {module}</p>

            <h4>Selected Test Scenario</h4>
            {selectedTestCases.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Scenario ID</th>
                    <th>Title</th>
                    <th>Expected Result</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedTestCases.map((tc, index) => (
                    <tr key={tc._id}>
                      <td>{index + 1}</td>
                      <td>{tc.testCaseId}</td>
                      <td>{tc.title}</td>
                      <td>{tc.expectedResult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p>No test scenario selected.</p>
            }
            </div>

            <div className="modal-footer">
              <button className="primary-btn" onClick={handleAddUseCase}>
                Add Test Scenario
              </button>
              <button className="primary-btn" onClick={handleBackFromSummary} style={{ marginLeft: "10px" }}>
                Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Added Use Cases */}
      {showAddedUseCaseModal && (
        <div className="modal-overlay">
          <div className="modal-content short-modal">
            <div className="modal-header">
              <h3>Added Test Scenario</h3>
              <button className="close-btn" onClick={() => setShowAddedUseCaseModal(false)}>✕</button>
            </div>

             <div className="modal-body">
            {addedUseCases.map((uc) => (
              <div key={uc.id} className="added-usecase-card">
                <div className="usecase-card-header">
              <div className="usecase-meta">
                <strong>Use Case ID:</strong> {uc.id}
                <strong>Name:</strong> {uc.name}
                <strong>Module:</strong> {uc.module}
              </div>
              <div className="card-actions">
                <button
                  className="secondary-btn"
                  onClick={() => addEmptyRow(uc.id)}>+ Add
                </button>
                <button
                  className="primary-btn"
                  onClick={() => saveUseCase(uc.id)}>Save</button>
               </div>
            </div>

          { /* <div className="scenario-actions" style={{ marginTop: "10px" }}>
  <button
    className="secondary-btn"
    onClick={() => navigate(`/usecase/${uc.id}/scenario/create`)}
  >
    ➕ Create Test Scenario
  </button>

  <button
    className="secondary-btn"
    style={{ marginLeft: "10px" }}
    onClick={() => navigate(`/usecase/${uc.id}/scenarios`)}
  >
    📄 View Test Scenarios
  </button>
</div>*/}

  <h4>Test Scenarios</h4>
    <table>
    <thead>  <tr>
      <th>S.No.</th>
      <th>Scenarios ID</th>
      <th>Title</th>
      <th>Expected Result</th>
      <th>Action</th>   </tr>
    </thead>
  <tbody>
  {uc.testCases.map((tc, index) => (
      <tr key={index}>
        <td>{index + 1}</td>
         <td>
          <input type="text" value={tc.testCaseId || ""} onChange={(e) => {
             const value = e.target.value;
             setAddedUseCases((prev) => prev.map((u) => {
             if (u.id === uc.id) {
               const updatedTests = u.testCases.map((t, i) => {
               if (i === index) return { ...t, testCaseId: value };
                  return t;
                });
                return { ...u, testCases: updatedTests };  }
                return u;
              }));
            }}/>
          </td>  
          <td>
            <input type="text" value={tc.title || ""} onChange={(e) => {
              const value = e.target.value;
              setAddedUseCases((prev) => prev.map((u) => {
              if (u.id === uc.id) {
              const updatedTests = u.testCases.map((t, i) => {
                if (i === index) return { ...t, title: value };
                  return t;
                });
                return { ...u, testCases: updatedTests };
                }
                return u;
              }));
            }}/>
          </td>
              <td>
                <input type="text" value={tc.expectedResult || ""} onChange={(e) => {
                  const value = e.target.value;
                    setAddedUseCases((prev) => prev.map((u) => {
                    if (u.id === uc.id) {
                    const updatedTests = u.testCases.map((t, i) => {
                    if (i === index) return { ...t, expectedResult: value };
                      return t;
                    });
                    return { ...u, testCases: updatedTests };
                    }
                    return u;
                  }));
              }}/>
                </td>
                 <td>
                  <button
                    className="delete-btn"
                    onClick={() => {
                    setAddedUseCases(prev => prev.map(u =>
                       u.id === uc.id
                       ? {...u, testCases: u.testCases.filter((_, i) => i !== index)  }  : u ) );
                       }} >
                      Delete
                 </button>
               </td>
            </tr>
         ))}
          {newRows.map((row, index) => (
            <tr key={row.tempId}>
            <td>{uc.testCases.length + index + 1}</td>
            <td><input type="text" value={row.testCaseId} onChange={(e) => {
            const value = e.target.value;
            setNewRows((prev) => prev.map(r => r.tempId === row.tempId ? { ...r, testCaseId: value } : r));
          }}/></td>
          <td><input type="text" value={row.title} onChange={(e) => {
            const value = e.target.value;
            setNewRows((prev) => prev.map(r => r.tempId === row.tempId ? { ...r, title: value } : r));
         }}/></td>
          <td><input type="text" value={row.expectedResult} onChange={(e) => {
             const value = e.target.value;
            setNewRows((prev) => prev.map(r => r.tempId === row.tempId ? { ...r, expectedResult: value } : r));
         }}/></td>
      </tr>
   ))}
 </tbody>
</table>
</div>
 ))}
</div>

<div className="modal-footer">
 <button className="primary-btn" onClick={handleBackFromAdded}>
    Back
  </button>
    </div>
  </div>  
</div>
      )}
    </div>
  );
}

export default UseCasePage;
