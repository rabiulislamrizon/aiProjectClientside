import React, { useState, useEffect } from "react";
import axios from "axios";

const SolutionsSectionAdmin = () => {
  const [solutionsData, setSolutionsData] = useState({
    tagline: "",
    title: "",
    solutions: [],
    carouselSettings: {},
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [editingSolution, setEditingSolution] = useState(null);
  const [newSolution, setNewSolution] = useState({
    icon: "",
    title: "",
    text: "",
    btnText: "Explore More",
    btnLink: "about.html",
  });

  // Fetch solutions data on component mount
  useEffect(() => {
    fetchSolutionsData();
  }, []);

  const fetchSolutionsData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section"
      );
      if (response.data.success) {
        setSolutionsData(response.data.data);
      } else {
        setError("Failed to load solutions data");
      }
    } catch (error) {
      console.error("Error fetching solutions data:", error);
      setError("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  const handleSectionChange = (e) => {
    const { name, value } = e.target;
    setSolutionsData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSectionUpdate = async () => {
    try {
      setLoading(true);
      const response = await axios.put(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section",
        solutionsData
      );
      if (response.data.success) {
        setSuccessMessage("Section updated successfully!");
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setError("Failed to update section");
        setTimeout(() => setError(null), 3000);
      }
    } catch (error) {
      console.error("Error updating section:", error);
      setError("Error connecting to server");
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleSolutionChange = (e, index) => {
    const { name, value } = e.target;
    const updatedSolutions = [...solutionsData.solutions];
    updatedSolutions[index] = {
      ...updatedSolutions[index],
      [name]: value,
    };
    setSolutionsData((prev) => ({
      ...prev,
      solutions: updatedSolutions,
    }));
  };

  const handleNewSolutionChange = (e) => {
    const { name, value } = e.target;
    setNewSolution((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addSolution = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section/solutions",
        newSolution
      );
      if (response.data.success) {
        setSuccessMessage("Solution added successfully!");
        await fetchSolutionsData(); // Refresh the data
        setNewSolution({
          icon: "",
          title: "",
          text: "",
          btnText: "Explore More",
          btnLink: "about.html",
        });
      } else {
        setError("Failed to add solution");
      }
    } catch (error) {
      console.error("Error adding solution:", error);
      setError("Error connecting to server");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccessMessage("");
        setError(null);
      }, 3000);
    }
  };

 const updateSolution = async (id) => {
  if (!editingSolution) return;

  try {
    setLoading(true);
    
    // Create a clean object with only the fields we need to update
    const solutionToUpdate = {
      icon: editingSolution.icon,
      title: editingSolution.title,
      text: editingSolution.text,
      btnText: editingSolution.btnText,
      btnLink: editingSolution.btnLink
    };
    
    const response = await axios.put(
      `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section/solutions/${id}`,
      solutionToUpdate
    );
    
    if (response.data.success) {
      setSuccessMessage("Solution updated successfully!");
      await fetchSolutionsData(); // Refresh the data
      setEditingSolution(null);
    } else {
      setError("Failed to update solution");
    }
  } catch (error) {
    console.error("Error updating solution:", error);
    setError("Error connecting to server");
  } finally {
    setLoading(false);
    setTimeout(() => {
      setSuccessMessage("");
      setError(null);
    }, 3000);
  }
};

  const deleteSolution = async (id) => {
    if (!window.confirm("Are you sure you want to delete this solution?"))
      return;

    try {
      setLoading(true);
      const response = await axios.delete(
        `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section/solutions/${id}`
      );
      if (response.data.success) {
        setSuccessMessage("Solution deleted successfully!");
        await fetchSolutionsData(); // Refresh the data
      } else {
        setError("Failed to delete solution");
      }
    } catch (error) {
      console.error("Error deleting solution:", error);
      setError("Error connecting to server");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccessMessage("");
        setError(null);
      }, 3000);
    }
  };

  const resetToDefault = async () => {
    if (
      !window.confirm(
        "Are you sure you want to reset the entire section to default values?"
      )
    )
      return;

    try {
      setLoading(true);
      const response = await axios.post(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section/reset"
      );
      if (response.data.success) {
        setSuccessMessage("Section reset to default successfully!");
        await fetchSolutionsData(); // Refresh the data
      } else {
        setError("Failed to reset section");
      }
    } catch (error) {
      console.error("Error resetting section:", error);
      setError("Error connecting to server");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccessMessage("");
        setError(null);
      }, 3000);
    }
  };

  if (loading && !solutionsData.solutions.length) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="container-fluid py-4 px-4"
      style={{ maxWidth: "1200px", margin: "0 auto" }}
    >
      <style>
        {`
          .admin-panel {
            background-color: #f8f9fa;
            border-radius: 12px;
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.08);
            overflow: hidden;
          }
          
          .admin-header {
            background: linear-gradient(45deg, #4e73df, #224abe);
            color: white;
            padding: 1.5rem;
            margin-bottom: 2rem;
            border-radius: 8px 8px 0 0;
          }
          
          .admin-card {
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.05);
            margin-bottom: 1.5rem;
            transition: all 0.2s;
          }
          
          .admin-card:hover {
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
          }
          
          .admin-card-header {
            background-color: #f8f9fa;
            padding: 1rem 1.5rem;
            border-bottom: 1px solid #e3e6f0;
            font-weight: 600;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .admin-card-body {
            padding: 1.5rem;
          }
          
          .solution-item {
            border: 1px solid #e3e6f0;
            border-radius: 8px;
            margin-bottom: 1rem;
            overflow: hidden;
            transition: all 0.2s;
          }
          
          .solution-item:hover {
            box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.05);
          }
          
          .solution-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.75rem 1rem;
            background-color: #f8f9fa;
            border-bottom: 1px solid #e3e6f0;
          }
          
          .solution-header h4 {
            margin: 0;
            font-size: 1.1rem;
            font-weight: 600;
          }
          
          .solution-actions {
            display: flex;
            gap: 0.5rem;
          }
          
          .solution-details {
            padding: 1rem;
            display: flex;
            gap: 1rem;
          }
          
          .solution-icon {
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 60px;
            height: 60px;
            background-color: #f1f3f9;
            border-radius: 8px;
            overflow: hidden;
          }
          
          .solution-content {
            flex-grow: 1;
          }
          
          .solution-content p {
            margin-bottom: 0.5rem;
          }
          
          .btn-xs {
            padding: 0.25rem 0.5rem;
            font-size: 0.75rem;
            line-height: 1.5;
          }
          
          .success-message {
            background-color: #d4edda;
            color: #155724;
            border-color: #c3e6cb;
            border-radius: 4px;
            padding: 1rem;
            margin-bottom: 1rem;
          }
          
          .error-message {
            background-color: #f8d7da;
            color: #721c24;
            border-color: #f5c6cb;
            border-radius: 4px;
            padding: 1rem;
            margin-bottom: 1rem;
          }
          
          .input-group {
            position: relative;
            margin-bottom: 1rem;
          }
          
          .input-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: #495057;
          }
          
          .form-control:focus {
            border-color: #4e73df;
            box-shadow: 0 0 0 0.2rem rgba(78, 115, 223, 0.25);
          }
          
          .btn-primary {
            background-color: #4e73df;
            border-color: #4e73df;
          }
          
          .btn-primary:hover {
            background-color: #2e59d9;
            border-color: #2653d4;
          }
          
          .btn-success {
            background-color: #1cc88a;
            border-color: #1cc88a;
          }
          
          .btn-success:hover {
            background-color: #17a673;
            border-color: #169b6b;
          }
          
          .btn-danger {
            background-color: #e74a3b;
            border-color: #e74a3b;
          }
          
          .btn-danger:hover {
            background-color: #e02d1b;
            border-color: #d52a1a;
          }
          
          .btn-info {
            background-color: #36b9cc;
            border-color: #36b9cc;
          }
          
          .btn-info:hover {
            background-color: #2c9faf;
            border-color: #2a96a5;
          }
          
          .btn-warning {
            background-color: #f6c23e;
            border-color: #f6c23e;
          }
          
          .btn-warning:hover {
            background-color: #f4b619;
            border-color: #f4b30d;
          }
          
          .solution-edit-form {
            padding: 1rem;
            background-color: #f8f9fa;
            border-radius: 4px;
          }
          
          .button-group {
            display: flex;
            gap: 0.5rem;
            margin-top: 1rem;
          }
          
          @media (max-width: 768px) {
            .solution-details {
              flex-direction: column;
            }
            
            .solution-header {
              flex-direction: column;
              align-items: flex-start;
              gap: 0.5rem;
            }
            
            .solution-actions {
              width: 100%;
            }
          }
        `}
      </style>

      <div className="admin-panel">
        <div className="admin-header">
          <h2 className="m-0">Solutions Section Admin</h2>
        </div>

        {successMessage && (
          <div className="alert alert-success mx-3 mt-3">{successMessage}</div>
        )}
        {error && <div className="alert alert-danger mx-3 mt-3">{error}</div>}

        <div className="row px-3">
          <div className="col-lg-12">
            <div className="admin-card">
              <div className="admin-card-header">
                <h3 className="m-0 fs-5">Section Header</h3>
              </div>
              <div className="admin-card-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="input-group">
                      <label htmlFor="tagline">Tagline:</label>
                      <input
                        type="text"
                        id="tagline"
                        name="tagline"
                        value={solutionsData.tagline || ""}
                        onChange={handleSectionChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="input-group">
                      <label htmlFor="title">Title (HTML allowed):</label>
                      <textarea
                        id="title"
                        name="title"
                        value={solutionsData.title || ""}
                        onChange={handleSectionChange}
                        className="form-control"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>
                <div className="text-end mt-3">
                  <button
                    className="btn btn-primary"
                    onClick={handleSectionUpdate}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Updating...
                      </>
                    ) : (
                      "Update Section Header"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row px-3">
          <div className="col-lg-12">
            <div className="admin-card">
              <div className="admin-card-header">
                <h3 className="m-0 fs-5">Solutions</h3>
              </div>
              <div className="admin-card-body">
                {solutionsData.solutions &&
                  solutionsData.solutions.map((solution, index) => (
                    <div key={solution.id} className="solution-item">
                      {editingSolution && editingSolution.id === solution.id ? (
                        <div className="solution-edit-form">
                          <div className="row">
                            <div className="col-md-6">
                              <div className="input-group">
                                <label>Icon URL:</label>
                                <input
                                  type="text"
                                  name="icon"
                                  value={editingSolution.icon}
                                  onChange={(e) =>
                                    setEditingSolution({
                                      ...editingSolution,
                                      icon: e.target.value,
                                    })
                                  }
                                  className="form-control"
                                />
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="input-group">
                                <label>Title:</label>
                                <input
                                  type="text"
                                  name="title"
                                  value={editingSolution.title}
                                  onChange={(e) =>
                                    setEditingSolution({
                                      ...editingSolution,
                                      title: e.target.value,
                                    })
                                  }
                                  className="form-control"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="input-group">
                            <label>Text:</label>
                            <textarea
                              name="text"
                              value={editingSolution.text}
                              onChange={(e) =>
                                setEditingSolution({
                                  ...editingSolution,
                                  text: e.target.value,
                                })
                              }
                              className="form-control"
                              rows={3}
                            />
                          </div>
                          <div className="row">
                            <div className="col-md-6">
                              <div className="input-group">
                                <label>Button Text:</label>
                                <input
                                  type="text"
                                  name="btnText"
                                  value={editingSolution.btnText}
                                  onChange={(e) =>
                                    setEditingSolution({
                                      ...editingSolution,
                                      btnText: e.target.value,
                                    })
                                  }
                                  className="form-control"
                                />
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="input-group">
                                <label>Button Link:</label>
                                <input
                                  type="text"
                                  name="btnLink"
                                  value={editingSolution.btnLink}
                                  onChange={(e) =>
                                    setEditingSolution({
                                      ...editingSolution,
                                      btnLink: e.target.value,
                                    })
                                  }
                                  className="form-control"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="button-group">
                            <button
                              className="btn btn-success"
                              onClick={() => updateSolution(solution.id)}
                              disabled={loading}
                            >
                              {loading ? (
                                <>
                                  <span
                                    className="spinner-border spinner-border-sm me-2"
                                    role="status"
                                    aria-hidden="true"
                                  ></span>
                                  Saving...
                                </>
                              ) : (
                                "Save Changes"
                              )}
                            </button>
                            <button
                              className="btn btn-secondary"
                              onClick={() => setEditingSolution(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="solution-header">
                            <h4>{solution.title}</h4>
                            <div className="solution-actions">
                              <button
                                className="btn btn-sm btn-info text-white"
                                onClick={() =>
                                  setEditingSolution({ ...solution })
                                }
                              >
                                <i className="fas fa-edit me-1"></i> Edit
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => deleteSolution(solution.id)}
                                disabled={loading}
                              >
                                <i className="fas fa-trash me-1"></i> Delete
                              </button>
                            </div>
                          </div>
                          <div className="solution-details">
                            <div className="solution-icon">
                              <img
                                src={solution.icon}
                                alt={solution.title}
                                width="50"
                                height="50"
                              />
                            </div>
                            <div className="solution-content">
                              <p>
                                <strong>Text:</strong> {solution.text}
                              </p>
                              <p className="mb-0">
                                <strong>Button:</strong> {solution.btnText}{" "}
                                <span className="badge bg-light text-dark">
                                  {solution.btnLink}
                                </span>
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        <div className="row px-3">
          <div className="col-lg-12">
            <div className="admin-card">
              <div className="admin-card-header">
                <h3 className="m-0 fs-5">Add New Solution</h3>
              </div>
              <div className="admin-card-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="input-group">
                      <label htmlFor="newIcon">Icon URL:</label>
                      <input
                        type="text"
                        id="newIcon"
                        name="icon"
                        value={newSolution.icon}
                        onChange={handleNewSolutionChange}
                        className="form-control"
                        placeholder="images/icons/ai-code.png"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="input-group">
                      <label htmlFor="newTitle">Title:</label>
                      <input
                        type="text"
                        id="newTitle"
                        name="title"
                        value={newSolution.title}
                        onChange={handleNewSolutionChange}
                        className="form-control"
                        placeholder="AI Code Generator"
                      />
                    </div>
                  </div>
                </div>
                <div className="input-group">
                  <label htmlFor="newText">Text:</label>
                  <textarea
                    id="newText"
                    name="text"
                    value={newSolution.text}
                    onChange={handleNewSolutionChange}
                    className="form-control"
                    rows={3}
                    placeholder="Description of the solution..."
                  />
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="input-group">
                      <label htmlFor="newBtnText">Button Text:</label>
                      <input
                        type="text"
                        id="newBtnText"
                        name="btnText"
                        value={newSolution.btnText}
                        onChange={handleNewSolutionChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="input-group">
                      <label htmlFor="newBtnLink">Button Link:</label>
                      <input
                        type="text"
                        id="newBtnLink"
                        name="btnLink"
                        value={newSolution.btnLink}
                        onChange={handleNewSolutionChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-end mt-3">
                  <button
                    className="btn btn-primary"
                    onClick={addSolution}
                    disabled={
                      loading ||
                      !newSolution.title ||
                      !newSolution.icon ||
                      !newSolution.text
                    }
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Adding...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-plus me-2"></i> Add Solution
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-footer text-center py-4">
          <button
            className="btn btn-warning"
            onClick={resetToDefault}
            disabled={loading}
          >
            <i className="fas fa-sync me-2"></i> Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionsSectionAdmin;
