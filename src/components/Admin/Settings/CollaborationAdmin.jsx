import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const CollaborationAdmin = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    imageUrl: "",
    userName: "",
    userImageUrl: "",
    postTime: "",
    description: "",
    prompt: ""
  });

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/collaboration-section');
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (!result.success || !result.data) {
          throw new Error('Invalid data format received from API');
        }
        
        setData(result.data);
        setFormData(prev => ({
          ...prev,
          title: result.data.title || ""
        }));
        setError(null);
      } catch (err) {
        console.error("Error fetching collaboration data:", err);
        setError(err.message || "Failed to load collaboration data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle section title update
  const handleTitleUpdate = async () => {
    try {
      const response = await fetch('/api/collaboration-section', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: formData.title,
          items: data.items,
          isActive: data.isActive
        })
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || "Failed to update title");
      }

      setData(result.data);
      alert("Section title updated successfully!");
    } catch (err) {
      console.error("Error updating title:", err);
      alert(`Error: ${err.message}`);
    }
  };

  // Toggle section visibility
  const toggleSectionVisibility = async () => {
    try {
      const response = await fetch('/api/collaboration-section/toggle', {
        method: 'PATCH'
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || "Failed to toggle visibility");
      }

      setData(result.data);
      alert(`Section is now ${result.data.isActive ? "visible" : "hidden"}!`);
    } catch (err) {
      console.error("Error toggling visibility:", err);
      alert(`Error: ${err.message}`);
    }
  };

  // Reset section to default
  const resetSection = async () => {
    if (!window.confirm("Are you sure you want to reset this section to default? This will remove all current items.")) {
      return;
    }

    try {
      const response = await fetch('/api/collaboration-section/reset', {
        method: 'POST'
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || "Failed to reset section");
      }

      setData(result.data);
      setFormData(prev => ({
        ...prev,
        title: result.data.title || ""
      }));
      alert("Section reset to default successfully!");
    } catch (err) {
      console.error("Error resetting section:", err);
      alert(`Error: ${err.message}`);
    }
  };

  // Add new collaboration item
  const handleAddItem = async () => {
    try {
      const response = await fetch('/api/collaboration-section/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          imageUrl: formData.imageUrl,
          user: {
            name: formData.userName,
            imageUrl: formData.userImageUrl
          },
          postTime: formData.postTime,
          description: formData.description,
          prompt: formData.prompt
        })
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || "Failed to add item");
      }

      setData(result.data);
      setFormData(prev => ({
        ...prev,
        imageUrl: "",
        userName: "",
        userImageUrl: "",
        postTime: "",
        description: "",
        prompt: ""
      }));
      setShowAddForm(false);
      alert("Item added successfully!");
    } catch (err) {
      console.error("Error adding item:", err);
      alert(`Error: ${err.message}`);
    }
  };

  // Start editing an item
  const startEditing = (item) => {
    setEditingItem(item);
    setFormData(prev => ({
      ...prev,
      imageUrl: item.imageUrl,
      userName: item.user.name,
      userImageUrl: item.user.imageUrl,
      postTime: item.postTime,
      description: item.description,
      prompt: item.prompt
    }));
  };

  // Update an existing item
  const handleUpdateItem = async () => {
    if (!editingItem) return;

    try {
      const response = await fetch(`/api/collaboration-section/items/${editingItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          imageUrl: formData.imageUrl,
          user: {
            name: formData.userName,
            imageUrl: formData.userImageUrl
          },
          postTime: formData.postTime,
          description: formData.description,
          prompt: formData.prompt
        })
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || "Failed to update item");
      }

      setData(result.data);
      setEditingItem(null);
      setFormData(prev => ({
        ...prev,
        imageUrl: "",
        userName: "",
        userImageUrl: "",
        postTime: "",
        description: "",
        prompt: ""
      }));
      alert("Item updated successfully!");
    } catch (err) {
      console.error("Error updating item:", err);
      alert(`Error: ${err.message}`);
    }
  };

  // Delete an item
  const handleDeleteItem = async (itemId) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      const response = await fetch(`/api/collaboration-section/items/${itemId}`, {
        method: 'DELETE'
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || "Failed to delete item");
      }

      setData(result.data);
      alert("Item deleted successfully!");
    } catch (err) {
      console.error("Error deleting item:", err);
      alert(`Error: ${err.message}`);
    }
  };

  // Reorder items
  const moveItem = async (index, direction) => {
    if (!data.items || data.items.length <= 1) return;
    
    const newItems = [...data.items];
    if (direction === 'up' && index > 0) {
      [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
    } else if (direction === 'down' && index < newItems.length - 1) {
      [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
    } else {
      return;
    }

    try {
      const response = await fetch('/api/collaboration-section', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: data.title,
          items: newItems,
          isActive: data.isActive
        })
      });

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || "Failed to reorder items");
      }

      setData(result.data);
    } catch (err) {
      console.error("Error reordering items:", err);
      alert(`Error: ${err.message}`);
    }
  };

  // Cancel editing/adding
  const cancelEdit = () => {
    setEditingItem(null);
    setShowAddForm(false);
    setFormData(prev => ({
      ...prev,
      imageUrl: "",
      userName: "",
      userImageUrl: "",
      postTime: "",
      description: "",
      prompt: ""
    }));
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          <h4 className="alert-heading">Error Loading Admin Panel</h4>
          <p>{error}</p>
          <hr />
          <p className="mb-0">Please try again later or contact support.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Collaboration Section Admin</h3>
        </div>
        <div className="card-body">
          {/* Section Settings */}
          <div className="mb-4">
            <h4>Section Settings</h4>
            <div className="mb-3">
              <label htmlFor="sectionTitle" className="form-label">Section Title</label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  id="sectionTitle"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
                <button className="btn btn-outline-secondary" type="button" onClick={handleTitleUpdate}>
                  Update
                </button>
              </div>
            </div>
            <div className="d-flex gap-2">
              <button 
                className={`btn ${data.isActive ? 'btn-warning' : 'btn-success'}`}
                onClick={toggleSectionVisibility}
              >
                {data.isActive ? 'Hide Section' : 'Show Section'}
              </button>
              <button className="btn btn-danger" onClick={resetSection}>
                Reset to Default
              </button>
            </div>
            <div className="mt-2">
              <span className={`badge ${data.isActive ? 'bg-success' : 'bg-danger'}`}>
                Section is {data.isActive ? 'visible' : 'hidden'}
              </span>
            </div>
          </div>

          <hr />

          {/* Items Management */}
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Collaboration Items</h4>
              <button 
                className="btn btn-primary"
                onClick={() => setShowAddForm(true)}
                disabled={showAddForm || editingItem}
              >
                Add New Item
              </button>
            </div>

            {/* Add/Edit Form */}
            {(showAddForm || editingItem) && (
              <div className="card mb-4">
                <div className="card-header">
                  {editingItem ? 'Edit Item' : 'Add New Item'}
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="imageUrl" className="form-label">Image URL</label>
                      <input
                        type="text"
                        className="form-control"
                        id="imageUrl"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="userName" className="form-label">User Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="userName"
                        name="userName"
                        value={formData.userName}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="userImageUrl" className="form-label">User Image URL</label>
                      <input
                        type="text"
                        className="form-control"
                        id="userImageUrl"
                        name="userImageUrl"
                        value={formData.userImageUrl}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="postTime" className="form-label">Post Time</label>
                      <input
                        type="text"
                        className="form-control"
                        id="postTime"
                        name="postTime"
                        value={formData.postTime}
                        onChange={handleInputChange}
                        placeholder="e.g., 2 days ago"
                      />
                    </div>
                    <div className="col-12 mb-3">
                      <label htmlFor="description" className="form-label">Description</label>
                      <textarea
                        className="form-control"
                        id="description"
                        name="description"
                        rows="3"
                        value={formData.description}
                        onChange={handleInputChange}
                        required
                      ></textarea>
                    </div>
                    <div className="col-12 mb-3">
                      <label htmlFor="prompt" className="form-label">Prompt</label>
                      <textarea
                        className="form-control"
                        id="prompt"
                        name="prompt"
                        rows="2"
                        value={formData.prompt}
                        onChange={handleInputChange}
                      ></textarea>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <button 
                      className="btn btn-primary"
                      onClick={editingItem ? handleUpdateItem : handleAddItem}
                    >
                      {editingItem ? 'Update Item' : 'Add Item'}
                    </button>
                    <button className="btn btn-secondary" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Items List */}
            {data.items && data.items.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Image</th>
                      <th>User</th>
                      <th>Description</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.items.map((item, index) => (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <span className="me-2">{index + 1}</span>
                            <div className="btn-group-vertical btn-group-sm">
                              <button 
                                className="btn btn-outline-secondary"
                                onClick={() => moveItem(index, 'up')}
                                disabled={index === 0}
                              >
                                ↑
                              </button>
                              <button 
                                className="btn btn-outline-secondary"
                                onClick={() => moveItem(index, 'down')}
                                disabled={index === data.items.length - 1}
                              >
                                ↓
                              </button>
                            </div>
                          </div>
                        </td>
                        <td>
                          <img 
                            src={item.imageUrl} 
                            alt={item.description}
                            className="img-thumbnail"
                            style={{ maxWidth: '100px' }}
                            onError={(e) => {
                              e.target.src = "https://placehold.co/100x100?text=No+Image";
                            }}
                          />
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            {item.user.imageUrl && (
                              <img 
                                src={item.user.imageUrl} 
                                alt={item.user.name}
                                className="rounded-circle me-2"
                                style={{ width: '30px', height: '30px' }}
                                onError={(e) => {
                                  e.target.src = "https://placehold.co/30x30?text=User";
                                }}
                              />
                            )}
                            <div>
                              <div>{item.user.name || "Anonymous"}</div>
                              <small className="text-muted">{item.postTime}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>{item.description}</div>
                          {item.prompt && (
                            <small className="text-muted d-block">Prompt: {item.prompt}</small>
                          )}
                        </td>
                        <td>
                          <div className="btn-group" role="group">
                            <button 
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => startEditing(item)}
                              disabled={showAddForm || editingItem}
                            >
                              Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteItem(item.id)}
                              disabled={showAddForm || editingItem}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="alert alert-info">
                No collaboration items found. Add some items to get started.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborationAdmin;