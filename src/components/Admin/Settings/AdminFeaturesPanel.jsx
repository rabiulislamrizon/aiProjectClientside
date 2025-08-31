import React, { useState, useEffect } from "react";

const AdminFeaturesPanel = () => {
  const [featuresData, setFeaturesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newFeature, setNewFeature] = useState({
    title: "",
    description: "",
    icon: "",
    link: "about.html",
  });
  const [editingFeature, setEditingFeature] = useState(null);
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "",
  });

  // Fetch features data
  const fetchFeaturesData = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features");

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success && result.data) {
        setFeaturesData(result.data);
      } else {
        setError(result.message || "Failed to fetch features data");
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching features data");
    } finally {
      setLoading(false);
    }
  };

  // Initialize data
  useEffect(() => {
    fetchFeaturesData();
  }, []);

  // Show notification
  const showNotification = (message, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(
      () => setNotification({ show: false, message: "", type: "" }),
      3000
    );
  };

  // Update main title
  const handleUpdateTitle = async () => {
    if (!featuresData) return;

    try {
      const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: featuresData.title,
          features: featuresData.features,
          isActive: featuresData.isActive,
        }),
      });

      const result = await response.json();

      if (result.success) {
        showNotification("Title updated successfully");
        setIsEditing(false);
        fetchFeaturesData();
      } else {
        showNotification(result.message || "Failed to update title", "error");
      }
    } catch (err) {
      showNotification("Error updating title: " + err.message, "error");
    }
  };

  // Toggle active status
  const handleToggleActive = async () => {
    if (!featuresData) return;

    try {
      const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/toggle", {
        method: "PATCH",
      });

      const result = await response.json();

      if (result.success) {
        showNotification(
          `Section ${
            result.data.isActive ? "activated" : "deactivated"
          } successfully`
        );
        fetchFeaturesData();
      } else {
        showNotification(result.message || "Failed to toggle status", "error");
      }
    } catch (err) {
      showNotification("Error toggling status: " + err.message, "error");
    }
  };

  // Reset to default
  const handleReset = async () => {
    if (!window.confirm("Are you sure you want to reset to default settings?"))
      return;

    try {
      const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/reset", {
        method: "POST",
      });

      const result = await response.json();

      if (result.success) {
        showNotification("Reset to default successfully");
        fetchFeaturesData();
      } else {
        showNotification(result.message || "Failed to reset", "error");
      }
    } catch (err) {
      showNotification("Error resetting: " + err.message, "error");
    }
  };

  // Add new feature
  const handleAddFeature = async () => {
    if (!newFeature.title || !newFeature.description || !newFeature.icon) {
      showNotification("Please fill all required fields", "error");
      return;
    }

    try {
      const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/feature", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newFeature),
      });

      const result = await response.json();

      if (result.success) {
        showNotification("Feature added successfully");
        setNewFeature({
          title: "",
          description: "",
          icon: "",
          link: "about.html",
        });
        fetchFeaturesData();
      } else {
        showNotification(result.message || "Failed to add feature", "error");
      }
    } catch (err) {
      showNotification("Error adding feature: " + err.message, "error");
    }
  };

  // Update feature
  const handleUpdateFeature = async () => {
    if (!editingFeature) return;

    try {
      const response = await fetch(
        `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/feature/${editingFeature.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editingFeature),
        }
      );

      const result = await response.json();

      if (result.success) {
        showNotification("Feature updated successfully");
        setEditingFeature(null);
        fetchFeaturesData();
      } else {
        showNotification(result.message || "Failed to update feature", "error");
      }
    } catch (err) {
      showNotification("Error updating feature: " + err.message, "error");
    }
  };

  // Delete feature
  const handleDeleteFeature = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feature?"))
      return;

    try {
      const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/feature/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        showNotification("Feature deleted successfully");
        fetchFeaturesData();
      } else {
        showNotification(result.message || "Failed to delete feature", "error");
      }
    } catch (err) {
      showNotification("Error deleting feature: " + err.message, "error");
    }
  };

  // Render loading state
  if (loading) {
    return <div className="admin-loading">Loading admin panel...</div>;
  }

  // Render error state
  if (error) {
    return (
      <div className="admin-error">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={fetchFeaturesData} className="btn btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <h1>Features Section Admin Panel</h1>

      {/* Notification */}
      {notification.show && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Section Controls */}
      <div className="admin-section">
        <h2>Section Controls</h2>

        <div className="admin-control-group">
          <div className="admin-control-item">
            <label>Section Title:</label>
            {isEditing ? (
              <div className="admin-edit-group">
                <input
                  type="text"
                  value={featuresData?.title || ""}
                  onChange={(e) =>
                    setFeaturesData({ ...featuresData, title: e.target.value })
                  }
                  className="form-control"
                />
                <button onClick={handleUpdateTitle} className="btn btn-success">
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="admin-display-group">
                <p>{featuresData?.title}</p>
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn btn-primary"
                >
                  Edit
                </button>
              </div>
            )}
          </div>

          <div className="admin-control-item">
            <label>Section Status:</label>
            <div className="admin-display-group">
              <span
                className={`status-badge ${
                  featuresData?.isActive ? "active" : "inactive"
                }`}
              >
                {featuresData?.isActive ? "Active" : "Inactive"}
              </span>
              <button onClick={handleToggleActive} className="btn btn-warning">
                {featuresData?.isActive ? "Deactivate" : "Activate"}
              </button>
            </div>
          </div>

          <div className="admin-control-item">
            <button onClick={handleReset} className="btn btn-danger">
              Reset to Default
            </button>
          </div>
        </div>
      </div>

      {/* Features List */}
      <div className="admin-section">
        <h2>Features Management</h2>

        <div className="features-list">
          {featuresData?.features?.map((feature) => (
            <div key={feature.id} className="feature-item">
              {editingFeature?.id === feature.id ? (
                <div className="feature-edit-form">
                  <div className="form-group">
                    <label>Title:</label>
                    <input
                      type="text"
                      value={editingFeature.title}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          title: e.target.value,
                        })
                      }
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <label>Description:</label>
                    <textarea
                      value={editingFeature.description}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          description: e.target.value,
                        })
                      }
                      className="form-control"
                      rows={3}
                    />
                  </div>
                  <div className="form-group">
                    <label>Icon Class:</label>
                    <input
                      type="text"
                      value={editingFeature.icon}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          icon: e.target.value,
                        })
                      }
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <label>Link:</label>
                    <input
                      type="text"
                      value={editingFeature.link}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          link: e.target.value,
                        })
                      }
                      className="form-control"
                    />
                  </div>
                  <div className="form-actions">
                    <button
                      onClick={handleUpdateFeature}
                      className="btn btn-success"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingFeature(null)}
                      className="btn btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="feature-display">
                  <div className="feature-info">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                    <div className="feature-meta">
                      <span>Icon: {feature.icon}</span>
                      <span>Link: {feature.link}</span>
                    </div>
                  </div>
                  <div className="feature-actions">
                    <button
                      onClick={() => setEditingFeature(feature)}
                      className="btn btn-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteFeature(feature.id)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add New Feature */}
      <div className="admin-section">
        <h2>Add New Feature</h2>

        <div className="add-feature-form">
          <div className="form-group">
            <label>Title*:</label>
            <input
              type="text"
              value={newFeature.title}
              onChange={(e) =>
                setNewFeature({ ...newFeature, title: e.target.value })
              }
              className="form-control"
              placeholder="Enter feature title"
            />
          </div>
          <div className="form-group">
            <label>Description*:</label>
            <textarea
              value={newFeature.description}
              onChange={(e) =>
                setNewFeature({ ...newFeature, description: e.target.value })
              }
              className="form-control"
              rows={3}
              placeholder="Enter feature description"
            />
          </div>
          <div className="form-group">
            <label>Icon Class*:</label>
            <input
              type="text"
              value={newFeature.icon}
              onChange={(e) =>
                setNewFeature({ ...newFeature, icon: e.target.value })
              }
              className="form-control"
              placeholder="e.g., icon-high-resolution-images"
            />
          </div>
          <div className="form-group">
            <label>Link:</label>
            <input
              type="text"
              value={newFeature.link}
              onChange={(e) =>
                setNewFeature({ ...newFeature, link: e.target.value })
              }
              className="form-control"
              placeholder="e.g., about.html"
            />
          </div>
          <button onClick={handleAddFeature} className="btn btn-success">
            Add Feature
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminFeaturesPanel;
