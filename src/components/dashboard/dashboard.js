import React, { useState, useEffect } from "react";
import "./dashboard.css";
import { useNavigate } from "react-router-dom";
import ManualEpicDetails from "../modals/ManualDetails";

function Dashboard() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(null);
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [activeDetailModal, setActiveDetailModal] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    projectTypes: [],
    framework: "",
    function: "",
    testingType: "",
    developmentMethodology: "",

    manualDetails: {
    epicId: "",
    stories: [
      { userStory: "", useCase: "", useScenario: "" },
    ],
  },

    webDetails: {
      appUrl: "",
      frontendTech: "",
      browsers: [],
    },
     mobileDetails: {
    platform: "",       
    deviceTypes: [], 
    appType: "",
    osVersion: "",    
  },

  apiDetails: {
    baseUrl: "",
    apiVersion: "",
    requestFormat: "",
    responseFormat: "",     
  },

  desktopDetails: {
    os: [],           
    architecture: "",
    dependencies: "",
  },
  });

  const PROJECT_TYPES = ["Web", "Mobile", "API", "Desktop"];

  useEffect(() => {
    if (!userId) navigate("/login");
  }, [userId, navigate]);

  useEffect(() => {
    if (!userId) return;

    const token = localStorage.getItem("token");
    fetch("http://localhost:5000/projects", {
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  })      
   .then((res) => res.json())
   .then((data) => setProjects(data))
   .catch((err) => console.error(err));
}, [userId]);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/login");
  };

  // Project Type click
  const handleProjectTypeClick = (type) => {
    if (!formData.projectTypes.includes(type)) {
    setFormData(prev => ({
      ...prev,
      projectTypes: [...prev.projectTypes, type]
    }));
  }
    setActiveDetailModal(type);
  }
    /*if (type === "Web") {
      setShowWebModal(true);
      return;
    } else {
      setFormData((prev) => {
        const exists = prev.projectTypes.includes(type);
        const newProjectTypes = exists
          ? prev.projectTypes.filter((t) => t !== type)
          : [...prev.projectTypes, type];
        return { ...prev, projectTypes: newProjectTypes };
      });
    }
  };*/
  const handleCancel = () => {
    resetForm();
  };

  // Create project
  const handleCreateProject = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Project name required");
      return;
    }
    const projectTypes = [...formData.projectTypes];
    if (formData.webDetails.appUrl && !projectTypes.includes("Web")) {
    projectTypes.push("Web");
   }

    if (projectTypes.length === 0) {
      alert("Select at least one project type");
      return;
    }
    const payload = {
    ...formData,
    projectTypes,
    userId, 
    webDetails: projectTypes.includes("Web") ? formData.webDetails: undefined,
    mobileDetails: projectTypes.includes("Mobile") ? formData.mobileDetails : undefined,
    apiDetails: projectTypes.includes("API") ? formData.apiDetails : undefined,
    desktopDetails: projectTypes.includes("Desktop") ? formData.desktopDetails : undefined,
    developmentMethodology: formData.developmentMethodology || undefined,
   };
     console.log("Payload before POST:", payload);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json", 
          "Authorization": `Bearer ${token}`,
         },
        body: JSON.stringify(payload),
      });

      const savedProject = await response.json();
      setProjects([...projects, savedProject]);
      resetForm();
      navigate(`/usecase/${savedProject._id}`);

    } catch (err) {
      console.error("Error creating project", err);
    }
  };

  // Delete project
  const handleDeleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;

    try {
      const token = localStorage.getItem("token");
      await fetch(`http://localhost:5000/projects/${id}`, { 
        method: "DELETE" ,
        headers: {
        "Authorization": `Bearer ${token}`,
      },});
      setProjects(projects.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting project", err);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      projectTypes: [],
      framework: "",
      function: "",
      testingType: "",
      developmentMethodology: "",

      webDetails: { appUrl: "", frontendTech: "", browsers: [] },
      mobileDetails: { platform: "", deviceTypes: [], osVersion: "", appType: "",},
      apiDetails: { baseUrl: "", apiVersion: "", requestFormat: "", responseFormat: "", },
      desktopDetails: { os: [], architecture: "", dependencies: "",},
  });
    setShowModal(false);
    setActiveDetailModal(null);
    //setActiveTab("existing");
  };

  const filteredProjects = projects.filter((proj) => {
    const matchesSearch = proj.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "" || proj.testingType === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Projects</h2>
        <ul>
          <li
            className={activeTab === "existing" ? "active" : ""}
            onClick={() => setActiveTab("existing")}
          >
            Existing Projects
          </li>
          <li onClick={() => setShowModal(true)}>Create New Project</li>
        </ul>
      </aside>

      {/* Main */}
      <main className="main-content">
        <div className="header">
          <h1>Existing Projects</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="toolbar">
          <input
            type="text"
            placeholder="Search project..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="">All</option>
            <option value="Manual">Manual</option>
            <option value="Automation">Automation</option>
          </select>
        </div>

        {filteredProjects.length === 0 ? (
          <p className="empty-text">No projects yet.</p>
        ) : (
          <div className="project-grid">
            {filteredProjects.map((proj) => (
              <div key={proj._id} className={`project-card`}>
                <h3 className="project-name">{proj.name}</h3>
                <p>
                  <span>Types:</span> {proj.projectTypes?.join(", ") || "—"}
                </p>
                <p>
                  <span>Framework:</span> {proj.framework || "—"}
                </p>
                <p>
                  <span>Function:</span> {proj.function || "—"}
                </p>
                <p>
                  <span>Testing:</span> {proj.testingType}
                </p>
                <p>
                   <span>Methodology:</span> {proj.developmentMethodology || "—"}
                </p>

                <div className="card-actions">
                  <button className="delete-btn" onClick={() => handleDeleteProject(proj._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Create Project Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create New Project</h2>
            <form onSubmit={handleCreateProject}>
              <input
                type="text"
                placeholder="Project Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />

              <div className="project-type-section">
                <label>Project Type</label>
                <div className="project-type-options">
                  {PROJECT_TYPES.map((type) => (
                    <button
                      type="button"
                      key={type}
                      className={`type-pill ${
                        formData.projectTypes.includes(type) ? "selected" : ""
                      }`}
                      onClick={() => handleProjectTypeClick(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                placeholder="Framework"
                value={formData.framework}
                onChange={(e) => setFormData({ ...formData, framework: e.target.value })}
              />
              <input
                type="text"
                placeholder="Function"
                value={formData.function}
                onChange={(e) => setFormData({ ...formData, function: e.target.value })}
              />
              <select
                value={formData.testingType}
                onChange={(e) => setFormData({ ...formData, testingType: e.target.value })}
              >
                <option value="">Select Testing Type</option>
                <option value="Manual">Manual</option>
                <option value="Automation">Automation</option>
              </select>

              {formData.testingType === "Manual" && (
               <ManualEpicDetails
              manualDetails={formData.manualDetails}
              setFormData={setFormData}/>
             )}

              <select
                value={formData.developmentMethodology}
                onChange={(e) =>
                setFormData({ ...formData, developmentMethodology: e.target.value })
                }>
                <option value="">Select Development Methodology</option>
                <option value="Traditional">Traditional</option>
                <option value="Agile">Agile</option>
              </select>

              <div className="modal-actions">
                <button type="button" className="cancel" onClick={handleCancel}>
                  Cancel
                </button>
                <button type="submit" >Create Use Case</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Web Modal */}
      {activeDetailModal === "Web" && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Web Application Details</h2>
            <input
              type="text"
              placeholder="Application URL"
              value={formData.webDetails.appUrl}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  webDetails: { ...prev.webDetails, appUrl: e.target.value },
                }))
              }
            />
            <input
              type="text"
              placeholder="Frontend Technology"
              value={formData.webDetails.frontendTech}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  webDetails: { ...prev.webDetails, frontendTech: e.target.value },
                }))
              }
            />
            <label>Browser Support</label>
            <div className="project-type-options">
              {["Chrome", "Firefox", "Edge", "Safari"].map((browser) => (
                <button
                  type="button"
                  key={browser}
                  className={`type-pill ${
                    formData.webDetails.browsers.includes(browser) ? "selected" : ""
                  }`}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      webDetails: {
                        ...prev.webDetails,
                        browsers: prev.webDetails.browsers.includes(browser)
                          ? prev.webDetails.browsers.filter((b) => b !== browser)
                          : [...prev.webDetails.browsers, browser],
                      },
                    }))
                  }
                >
                  {browser}
                </button>
              ))}
            </div>

            <div className="modal-actions">
              <button type= "button" className="cancel" onClick={() => setActiveDetailModal(null)}>
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    projectTypes: prev.projectTypes.includes("Web")
                      ? prev.projectTypes
                      : [...prev.projectTypes, "Web"],
                  }));
                  setActiveDetailModal(null);
                 // setShowModal(true);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )} 

      {activeDetailModal === "Desktop" && (
  <div className="modal-overlay">
    <div className="modal">
      <h2>Desktop Application Details</h2>

      <label>Operating System</label>
      <div className="project-type-options">
        {["Windows", "macOS", "Linux"].map((os) => (
          <button
            key={os}
            type="button"
            className={`type-pill ${
              formData.desktopDetails.os.includes(os) ? "selected" : ""
            }`}
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                desktopDetails: {
                  ...prev.desktopDetails,
                  os: prev.desktopDetails.os.includes(os)
                    ? prev.desktopDetails.os.filter((x) => x !== os)
                    : [...prev.desktopDetails.os, os],
                },
              }))
            }> {os} </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Architecture (32-bit / 64-bit)"
        value={formData.desktopDetails.architecture}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            desktopDetails: {
              ...prev.desktopDetails,
              architecture: e.target.value,
            },
          }))
        }
      />

      <input
        type="text"
        placeholder="Dependencies"
        value={formData.desktopDetails.dependencies}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            desktopDetails: {
              ...prev.desktopDetails,
              dependencies: e.target.value,
            },
          }))
        }
      />

      <div className="modal-actions">
        <button className="cancel" onClick={() => setActiveDetailModal(null)}>
          Cancel
        </button>
        <button
          onClick={() => {
            setFormData((prev) => ({
              ...prev,
              projectTypes: prev.projectTypes.includes("Desktop")
                ? prev.projectTypes
                : [...prev.projectTypes, "Desktop"],
            }));
            setActiveDetailModal(null);
          }}
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}
{activeDetailModal === "API" && (
  <div className="modal-overlay">
    <div className="modal">
      <h2>API Details</h2>

      <input
        type="text"
        placeholder="Base URL"
        value={formData.apiDetails.baseUrl}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            apiDetails: { ...prev.apiDetails, baseUrl: e.target.value },
          }))
        }
      />

      <input
        type="text"
        placeholder="API Version"
        value={formData.apiDetails.apiVersion}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            apiDetails: { ...prev.apiDetails, apiVersion: e.target.value },
          }))
        }
      />

      <input
        type="text"
        placeholder="Request Format (JSON/XML)"
        value={formData.apiDetails.requestFormat}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            apiDetails: { ...prev.apiDetails, requestFormat: e.target.value },
          }))
        }
      />

      <input
        type="text"
        placeholder="Response Format"
        value={formData.apiDetails.responseFormat}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            apiDetails: { ...prev.apiDetails, responseFormat: e.target.value },
          }))
        }
      />

      <div className="modal-actions">
        <button className="cancel" onClick={() => setActiveDetailModal(null)}>
          Cancel
        </button>
        <button
          onClick={() => {
            setFormData((prev) => ({
              ...prev,
              projectTypes: prev.projectTypes.includes("API")
                ? prev.projectTypes
                : [...prev.projectTypes, "API"],
            }));
            setActiveDetailModal(null);
          }}
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}
{activeDetailModal === "Mobile" && (
  <div className="modal-overlay">
    <div className="modal">
      <h2>Mobile Application Details</h2>

      <select
        value={formData.mobileDetails.platform}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            mobileDetails: { ...prev.mobileDetails, platform: e.target.value },
          }))
        }
      >
        <option value="">Select Platform</option>
        <option value="Android">Android</option>
        <option value="iOS">iOS</option>
      </select>

      <input
        type="text"
        placeholder="App Type (Native / Hybrid)"
        value={formData.mobileDetails.appType}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            mobileDetails: { ...prev.mobileDetails, appType: e.target.value },
          }))
        }
      />

      <input
        type="text"
        placeholder="OS Version"
        value={formData.mobileDetails.osVersion}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            mobileDetails: { ...prev.mobileDetails, osVersion: e.target.value },
          }))
        }
      />

      <label>Device Types</label>
      <div className="project-type-options">
        {["Phone", "Tablet"].map((d) => (
          <button
            key={d}
            type="button"
            className={`type-pill ${
              formData.mobileDetails.deviceTypes.includes(d) ? "selected" : ""
            }`}
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                mobileDetails: {
                  ...prev.mobileDetails,
                  deviceTypes: prev.mobileDetails.deviceTypes.includes(d)
                    ? prev.mobileDetails.deviceTypes.filter((x) => x !== d)
                    : [...prev.mobileDetails.deviceTypes, d], },
              }))
            } >
            {d}
          </button>
        ))}
      </div>

      <div className="modal-actions">
        <button className="cancel" onClick={() => setActiveDetailModal(null)}>
          Cancel
        </button>
        <button
          onClick={() => {
            setFormData((prev) => ({
              ...prev,
              projectTypes: prev.projectTypes.includes("Mobile")
                ? prev.projectTypes
                : [...prev.projectTypes, "Mobile"],
            }));
            setActiveDetailModal(null);
          }}> Save </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
export default Dashboard;
