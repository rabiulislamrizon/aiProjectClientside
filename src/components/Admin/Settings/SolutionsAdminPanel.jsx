import React, { useState, useEffect } from "react";
import axios from "axios";

const SolutionsAdminPanel = () => {
  const [solutionsData, setSolutionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "",
  });

  // Fetch data on component mount
  useEffect(() => {
    fetchSolutionsData();
  }, []);

  const fetchSolutionsData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section");

      if (
        response.data.success &&
        response.data.data &&
        response.data.data.sections
      ) {
        setSolutionsData(response.data.data.sections);
      } else {
        setError("No data available");
      }
    } catch (err) {
      console.error("Error fetching solutions data:", err);
      setError("Failed to load content. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (index, field, value) => {
    const updatedSections = [...solutionsData];
    updatedSections[index][field] = value;
    setSolutionsData(updatedSections);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const response = await axios.put("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section", {
        sections: solutionsData,
      });

      if (response.data.success) {
        showNotification("Content saved successfully!", "success");
      } else {
        showNotification("Failed to save content", "error");
      }
    } catch (err) {
      console.error("Error saving solutions data:", err);
      showNotification("Error saving content. Please try again.", "error");
    } finally {
      setSaving(false);
    }
  };

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(
      () => setNotification({ show: false, message: "", type: "" }),
      3000
    );
  };

  const addNewSection = () => {
    const newSection = {
      id: `section-${Date.now()}`,
      title: "New Section Title",
      description: "Enter section description here",
      imageUrl: "images/resource/default-image.png",
      imageAlt: "Section illustration",
      layout: "image-left",
    };
    setSolutionsData([...solutionsData, newSection]);
  };

  const removeSection = (index) => {
    if (solutionsData.length <= 1) {
      showNotification("At least one section is required", "error");
      return;
    }

    const updatedSections = [...solutionsData];
    updatedSections.splice(index, 1);
    setSolutionsData(updatedSections);
  };

  if (loading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4">Solutions Section Management</h2>

      {notification.show && (
        <div
          className={`alert alert-${
            notification.type === "success" ? "success" : "danger"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="card mb-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Solutions Sections</h5>
          <button className="btn btn-primary" onClick={addNewSection}>
            Add New Section
          </button>
        </div>
        <div className="card-body">
          {solutionsData.map((section, index) => (
            <div key={section.id} className="border rounded p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5>Section {index + 1}</h5>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeSection(index)}
                  disabled={solutionsData.length <= 1}
                >
                  Remove
                </button>
              </div>

              <div className="mb-3">
                <label className="form-label">Title (HTML allowed)</label>
                <textarea
                  className="form-control"
                  value={section.title}
                  onChange={(e) =>
                    handleInputChange(index, "title", e.target.value)
                  }
                  rows={2}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  value={section.description}
                  onChange={(e) =>
                    handleInputChange(index, "description", e.target.value)
                  }
                  rows={3}
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Image URL</label>
                  <input
                    type="text"
                    className="form-control"
                    value={section.imageUrl}
                    onChange={(e) =>
                      handleInputChange(index, "imageUrl", e.target.value)
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Image Alt Text</label>
                  <input
                    type="text"
                    className="form-control"
                    value={section.imageAlt}
                    onChange={(e) =>
                      handleInputChange(index, "imageAlt", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Layout</label>
                <select
                  className="form-select"
                  value={section.layout}
                  onChange={(e) =>
                    handleInputChange(index, "layout", e.target.value)
                  }
                >
                  <option value="image-left">Image on Left</option>
                  <option value="image-right">Image on Right</option>
                </select>
              </div>
            </div>
          ))}
        </div>
        <div className="card-footer">
          <button
            className="btn btn-success"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionsAdminPanel;
