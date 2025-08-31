import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEdit, FaTrash, FaPlus, FaSearch, FaSync } from "react-icons/fa";

const Licencekey = () => {
  // State for license keys
  const [licenseKeys, setLicenseKeys] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    key: "",
    email: "",
    product: "",
    status: "active",
    expiresAt: ""
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  
  // Fetch license keys
  const fetchLicenseKeys = async (page = 1, query = "") => {
    setLoading(true);
    try {
      let url = `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/license-keys?page=${page}&limit=${limit}`;
      
      if (query) {
        url = `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/license-keys/search?query=${query}&page=${page}&limit=${limit}`;
      }
      
      const response = await axios.get(url);
      
      if (response.data.success) {
        setLicenseKeys(response.data.licenseKeys);
        setTotalPages(response.data.totalPages);
        setCurrentPage(response.data.currentPage);
        setTotalCount(response.data.totalCount);
      }
    } catch (error) {
      console.error("Error fetching license keys:", error);
      toast.error("Failed to fetch license keys");
    } finally {
      setLoading(false);
    }
  };

  // Initialize data
  useEffect(() => {
    fetchLicenseKeys();
    
    // Cleanup function for when component unmounts
    return () => {
      // Cancel any pending requests if needed
    };
  }, []);
  
  // Add event listener for escape key to close modal
  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === 'Escape' && showModal) {
        setShowModal(false);
      }
    };
    
    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [showModal]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchLicenseKeys(1, searchQuery);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Prepare the data to be sent
      const dataToSubmit = {
        key: formData.key,
        email: formData.email,
        product: formData.product,
        status: formData.status,
        expiresAt: formData.expiresAt || null
      };
      
      let response;
      
      if (isEditing) {
        // Update existing license key
        console.log("Updating license key:", editId, dataToSubmit);
        response = await axios.put(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/license-key/${editId}`, dataToSubmit);
        toast.success("License key updated successfully");
      } else {
        // Create new license key
        console.log("Creating new license key:", dataToSubmit);
        response = await axios.post("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/license-key", dataToSubmit);
        toast.success("License key created successfully");
      }
      
      if (response.data.success) {
        // Close modal first to avoid state issues
        setShowModal(false);
        
        // Then reset form and refresh data
        setTimeout(() => {
          resetForm();
          fetchLicenseKeys(currentPage);
          setLoading(false);
        }, 300);
      }
    } catch (error) {
      setLoading(false);
      console.error("Error saving license key:", error);
      toast.error(error.response?.data?.message || "Error saving license key");
    }
  };

  // Handle edit
  const handleEdit = async (id) => {
    try {
      setLoading(true);
      const response = await axios.get(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/license-key/${id}`);
      
      if (response.data.success) {
        const licenseKey = response.data.licenseKey;
        
        // Format the date if it exists
        let formattedExpiry = "";
        if (licenseKey.expiresAt) {
          const date = new Date(licenseKey.expiresAt);
          formattedExpiry = date.toISOString().split('T')[0];
        }
        
        // Set the form data with all values
        setFormData({
          key: licenseKey.key || "",
          email: licenseKey.email || "", 
          product: licenseKey.product || "",
          status: licenseKey.status || "active",
          expiresAt: formattedExpiry
        });
        
        // Set editing state
        setIsEditing(true);
        setEditId(id);
        
        // Open modal after data is loaded
        setTimeout(() => {
          setShowModal(true);
          setLoading(false);
        }, 100);
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching license key for edit:", error);
      toast.error("Failed to fetch license key details");
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this license key?")) {
      try {
        const response = await axios.delete(`/license-key/${id}`);
        
        if (response.data.success) {
          toast.success("License key deleted successfully");
          fetchLicenseKeys(
            licenseKeys.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage
          );
        }
      } catch (error) {
        console.error("Error deleting license key:", error);
        toast.error("Failed to delete license key");
      }
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      key: "",
      email: "",
      product: "",
      status: "active",
      expiresAt: ""
    });
    setIsEditing(false);
    setEditId(null);
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    fetchLicenseKeys(page, searchQuery);
  };

  // Generate random license key
  const generateLicenseKey = () => {
    const keyPrefix = "FB-";
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = keyPrefix;
    const sections = 4;
    const sectionLength = 4;
    
    for (let s = 0; s < sections; s++) {
      if (s > 0) result += "-";
      for (let i = 0; i < sectionLength; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
      }
    }
    
    setFormData({
      ...formData,
      key: result
    });
  };

  return (
    <div className="container-fluid py-4">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="card-title m-0">License Key Management</h2>
                <button 
                  className="btn btn-primary" 
                  onClick={() => {
                    resetForm();
                    setShowModal(true);
                  }}
                >
                  <FaPlus className="me-1" /> Add License Key
                </button>
              </div>
              
              {/* Search Bar */}
              <div className="row mb-4">
                <div className="col-md-6 col-lg-4">
                  <form onSubmit={handleSearch} className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search by key, email or status..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="btn btn-outline-secondary" type="submit">
                      <FaSearch />
                    </button>
                    <button 
                      className="btn btn-outline-secondary" 
                      type="button" 
                      onClick={() => {
                        setSearchQuery("");
                        fetchLicenseKeys(1, "");
                      }}
                    >
                      <FaSync />
                    </button>
                  </form>
                </div>
              </div>
              
              {/* Table */}
              <div className="table-responsive">
                <table className="table table-striped table-hover">
                  <thead className="bg-light">
                    <tr>
                      <th>License Key</th>
                      <th>Email</th>
                      <th>Product</th>
                      <th>Status</th>
                      <th>Expires At</th>
                      <th>Created At</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="7" className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    ) : licenseKeys.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center py-4">
                          No license keys found
                        </td>
                      </tr>
                    ) : (
                      licenseKeys.map((key) => (
                        <tr key={key._id}>
                          <td className="text-monospace">{key.key}</td>
                          <td>{key.email}</td>
                          <td>{key.product}</td>
                          <td>
                            <span className={`badge ${
                              key.status === "active" 
                                ? "bg-success" 
                                : key.status === "expired" 
                                  ? "bg-danger" 
                                  : "bg-warning text-dark"
                            }`}>
                              {key.status}
                            </span>
                          </td>
                          <td>
                            {key.expiresAt 
                              ? new Date(key.expiresAt).toLocaleDateString() 
                              : "Never"}
                          </td>
                          <td>
                            {key.createdAt 
                              ? new Date(key.createdAt).toLocaleDateString() 
                              : "N/A"}
                          </td>
                          <td>
                            <div className="btn-group" role="group">
                              <button 
                                className="btn btn-sm btn-outline-primary" 
                                onClick={() => handleEdit(key._id)}
                              >
                                <FaEdit />
                              </button>
                              <button 
                                className="btn btn-sm btn-outline-danger" 
                                onClick={() => handleDelete(key._id)}
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <div>
                    Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, totalCount)} of {totalCount} entries
                  </div>
                  <nav aria-label="License key pagination">
                    <ul className="pagination mb-0">
                      <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button 
                          className="page-link" 
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                        >
                          Previous
                        </button>
                      </li>
                      
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        // Calculate page numbers to show around current page
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        
                        return (
                          <li 
                            key={pageNum} 
                            className={`page-item ${currentPage === pageNum ? "active" : ""}`}
                          >
                            <button 
                              className="page-link"
                              onClick={() => handlePageChange(pageNum)}
                            >
                              {pageNum}
                            </button>
                          </li>
                        );
                      })}
                      
                      <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <button 
                          className="page-link" 
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                        >
                          Next
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Modal for Create/Edit */}
      {showModal && (
        <>
          <div 
            className="modal fade show" 
            style={{ 
              display: "block", 
              backgroundColor: "rgba(0,0,0,0.5)" 
            }} 
            tabIndex="-1"
            onClick={(e) => {
              // Close modal when clicking the backdrop
              if (e.target.className.includes('modal fade show')) {
                setShowModal(false);
              }
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {isEditing ? "Edit License Key" : "Create License Key"}
                  </h5>
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => setShowModal(false)}
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">
                  <form onSubmit={handleSubmit} id="licenseKeyForm">
                    <div className="mb-3">
                      <label htmlFor="key" className="form-label">License Key</label>
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          id="key"
                          name="key"
                          value={formData.key || ""}
                          onChange={handleInputChange}
                          required
                        />
                        <button 
                          className="btn btn-outline-secondary" 
                          type="button" 
                          onClick={generateLicenseKey}
                        >
                          Generate
                        </button>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Customer Email</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email || ""}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="product" className="form-label">Product</label>
                      <select
                        className="form-select"
                        id="product"
                        name="product"
                        value={formData.product || ""}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select a product</option>
                        <option value="Basic">Basic</option>
                        <option value="Pro">Pro</option>
                        <option value="Enterprise">Enterprise</option>
                      </select>
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="status" className="form-label">Status</label>
                      <select
                        className="form-select"
                        id="status"
                        name="status"
                        value={formData.status || "active"}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="expired">Expired</option>
                      </select>
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="expiresAt" className="form-label">Expiration Date</label>
                      <input
                        type="date"
                        className="form-control"
                        id="expiresAt"
                        name="expiresAt"
                        value={formData.expiresAt || ""}
                        onChange={handleInputChange}
                      />
                      <small className="text-muted">Leave blank for lifetime licenses</small>
                    </div>
                  </form>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    form="licenseKeyForm"
                    className="btn btn-primary"
                  >
                    {isEditing ? "Update" : "Create"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Licencekey;