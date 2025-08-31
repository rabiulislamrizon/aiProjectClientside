import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TestimonialsAdmin = () => {
  const [header, setHeader] = useState({
    prefix: '',
    rating: '',
    reviewCount: ''
  });
  const [testimonials, setTestimonials] = useState([]);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [activeTab, setActiveTab] = useState('header');

  // Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/testimonials-section');
      
      if (response.data.success) {
        setHeader(response.data.data.header);
        setTestimonials(response.data.data.testimonials);
      } else {
        setError("Failed to fetch testimonials data");
      }
    } catch (err) {
      console.error("Error fetching testimonials:", err);
      setError("Failed to load testimonials. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Save header data
  const saveHeader = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/testimonials-header', header);
      
      if (response.data.success) {
        setSuccess("Header updated successfully!");
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError("Failed to update header");
      }
    } catch (err) {
      console.error("Error updating header:", err);
      setError("Failed to update header. Please try again.");
    }
  };

  // Save testimonial (both add and edit)
  const saveTestimonial = async (e) => {
    e.preventDefault();
    try {
      let response;
      
      if (editingTestimonial._id) {
        // Update existing testimonial
        response = await axios.put(
          `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/testimonials/${editingTestimonial._id}`,
          editingTestimonial
        );
      } else {
        // Add new testimonial
        response = await axios.post('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/testimonials', editingTestimonial);
      }
      
      if (response.data.success) {
        setSuccess(
          editingTestimonial._id 
            ? "Testimonial updated successfully!" 
            : "Testimonial added successfully!"
        );
        setEditingTestimonial(null);
        setTimeout(() => setSuccess(null), 3000);
        fetchData(); // Refresh the list
      } else {
        setError("Failed to save testimonial");
      }
    } catch (err) {
      console.error("Error saving testimonial:", err);
      setError("Failed to save testimonial. Please try again.");
    }
  };

  // Delete testimonial
  const deleteTestimonial = async (id) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) {
      return;
    }
    
    try {
      const response = await axios.delete(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/testimonials/${id}`);
      
      if (response.data.success) {
        setSuccess("Testimonial deleted successfully!");
        setTimeout(() => setSuccess(null), 3000);
        fetchData(); // Refresh the list
      } else {
        setError("Failed to delete testimonial");
      }
    } catch (err) {
      console.error("Error deleting testimonial:", err);
      setError("Failed to delete testimonial. Please try again.");
    }
  };

  // Reset form
  const resetForm = () => {
    setEditingTestimonial(null);
  };

  // Handle form changes
  const handleHeaderChange = (e) => {
    const { name, value } = e.target;
    setHeader(prev => ({ ...prev, [name]: value }));
  };

  const handleTestimonialChange = (e) => {
    const { name, value } = e.target;
    setEditingTestimonial(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return <div className="text-center py-5">Loading admin panel...</div>;
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Testimonials Section Admin</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      {success && (
        <div className="alert alert-success" role="alert">
          {success}
        </div>
      )}
      
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'header' ? 'active' : ''}`}
            onClick={() => setActiveTab('header')}
          >
            Section Header
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'testimonials' ? 'active' : ''}`}
            onClick={() => setActiveTab('testimonials')}
          >
            Testimonials
          </button>
        </li>
      </ul>
      
      {activeTab === 'header' && (
        <div className="card">
          <div className="card-header">
            <h4>Section Header Settings</h4>
          </div>
          <div className="card-body">
            <form onSubmit={saveHeader}>
              <div className="mb-3">
                <label htmlFor="prefix" className="form-label">Prefix</label>
                <input
                  type="text"
                  className="form-control"
                  id="prefix"
                  name="prefix"
                  value={header.prefix}
                  onChange={handleHeaderChange}
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="rating" className="form-label">Rating</label>
                <input
                  type="text"
                  className="form-control"
                  id="rating"
                  name="rating"
                  value={header.rating}
                  onChange={handleHeaderChange}
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="reviewCount" className="form-label">Review Count</label>
                <input
                  type="text"
                  className="form-control"
                  id="reviewCount"
                  name="reviewCount"
                  value={header.reviewCount}
                  onChange={handleHeaderChange}
                />
              </div>
              
              <button type="submit" className="btn btn-primary">
                Save Header
              </button>
            </form>
          </div>
        </div>
      )}
      
      {activeTab === 'testimonials' && (
        <div>
          <div className="card mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h4>Testimonials</h4>
              <button 
                className="btn btn-primary"
                onClick={() => setEditingTestimonial({
                  clientName: '',
                  clientTitle: '',
                  clientImage: '',
                  testimonialTitle: '',
                  testimonialText: '',
                  iconImage: '',
                  rating: 5,
                  order: testimonials.length
                })}
              >
                Add New Testimonial
              </button>
            </div>
            <div className="card-body">
              {testimonials.length === 0 ? (
                <p>No testimonials found. Add your first testimonial!</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Client</th>
                        <th>Title</th>
                        <th>Rating</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testimonials.map(testimonial => (
                        <tr key={testimonial._id}>
                          <td>{testimonial.order}</td>
                          <td>{testimonial.clientName}</td>
                          <td>{testimonial.testimonialTitle}</td>
                          <td>{testimonial.rating}/5</td>
                          <td>
                            <button 
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() => setEditingTestimonial(testimonial)}
                            >
                              Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => deleteTestimonial(testimonial._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
          
          {editingTestimonial && (
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h4>
                  {editingTestimonial._id ? 'Edit Testimonial' : 'Add New Testimonial'}
                </h4>
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
              <div className="card-body">
                <form onSubmit={saveTestimonial}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="clientName" className="form-label">Client Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="clientName"
                        name="clientName"
                        value={editingTestimonial.clientName}
                        onChange={handleTestimonialChange}
                        required
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label htmlFor="clientTitle" className="form-label">Client Title</label>
                      <input
                        type="text"
                        className="form-control"
                        id="clientTitle"
                        name="clientTitle"
                        value={editingTestimonial.clientTitle}
                        onChange={handleTestimonialChange}
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label htmlFor="clientImage" className="form-label">Client Image URL</label>
                      <input
                        type="text"
                        className="form-control"
                        id="clientImage"
                        name="clientImage"
                        value={editingTestimonial.clientImage}
                        onChange={handleTestimonialChange}
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label htmlFor="iconImage" className="form-label">Logo Image URL</label>
                      <input
                        type="text"
                        className="form-control"
                        id="iconImage"
                        name="iconImage"
                        value={editingTestimonial.iconImage}
                        onChange={handleTestimonialChange}
                      />
                    </div>
                    
                    <div className="col-md-12 mb-3">
                      <label htmlFor="testimonialTitle" className="form-label">Testimonial Title</label>
                      <input
                        type="text"
                        className="form-control"
                        id="testimonialTitle"
                        name="testimonialTitle"
                        value={editingTestimonial.testimonialTitle}
                        onChange={handleTestimonialChange}
                        required
                      />
                    </div>
                    
                    <div className="col-md-12 mb-3">
                      <label htmlFor="testimonialText" className="form-label">Testimonial Text</label>
                      <textarea
                        className="form-control"
                        id="testimonialText"
                        name="testimonialText"
                        rows="3"
                        value={editingTestimonial.testimonialText}
                        onChange={handleTestimonialChange}
                      ></textarea>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label htmlFor="rating" className="form-label">Rating</label>
                      <select
                        className="form-control"
                        id="rating"
                        name="rating"
                        value={editingTestimonial.rating}
                        onChange={handleTestimonialChange}
                      >
                        {[1, 2, 3, 4, 5].map(num => (
                          <option key={num} value={num}>{num}/5</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label htmlFor="order" className="form-label">Display Order</label>
                      <input
                        type="number"
                        className="form-control"
                        id="order"
                        name="order"
                        value={editingTestimonial.order}
                        onChange={handleTestimonialChange}
                      />
                    </div>
                  </div>
                  
                  <button type="submit" className="btn btn-primary">
                    {editingTestimonial._id ? 'Update Testimonial' : 'Add Testimonial'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TestimonialsAdmin;