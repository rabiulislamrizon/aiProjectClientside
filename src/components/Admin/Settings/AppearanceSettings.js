import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AppearanceSettings = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    buttonText: "",
    buttonUrl: "",
    isActive: true
  });
  const [editingId, setEditingId] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/banners");
      setBanners(response.data.data || []);
    } catch (error) {
      console.error("Error fetching banners:", error);
      toast.error("Failed to load banners");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Create a preview URL for the image
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      buttonText: "",
      buttonUrl: "",
      isActive: true
    });
    setSelectedFile(null);
    setPreviewImage(null);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("buttonText", formData.buttonText);
      formDataToSend.append("buttonUrl", formData.buttonUrl);
      formDataToSend.append("isActive", formData.isActive);
      
      if (selectedFile) {
        formDataToSend.append("bannerImage", selectedFile);
      }

      let response;
      if (editingId) {
        response = await axios.put(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/banners/${editingId}`, formDataToSend, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
        toast.success("Banner updated successfully");
      } else {
        response = await axios.post("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/banners", formDataToSend, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
        toast.success("Banner created successfully");
      }

      resetForm();
      fetchBanners();
    } catch (error) {
      console.error("Error saving banner:", error);
      toast.error(editingId ? "Failed to update banner" : "Failed to create banner");
    }
  };

  const handleEdit = (banner) => {
    setFormData({
      title: banner.title || "",
      description: banner.description || "",
      buttonText: banner.buttonText || "",
      buttonUrl: banner.buttonUrl || "",
      isActive: banner.isActive || false
    });
    setEditingId(banner._id);
    setPreviewImage(banner.imageUrl);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this banner?")) {
      try {
        await axios.delete(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/banners/${id}`);
        toast.success("Banner deleted successfully");
        fetchBanners();
      } catch (error) {
        console.error("Error deleting banner:", error);
        toast.error("Failed to delete banner");
      }
    }
  };

  return (
    <div>
      <h3 className="mb-4 border-bottom pb-3">Banner Options</h3>

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-light">
          <h5 className="mb-0">{editingId ? "Edit Banner" : "Add New Banner"}</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="bannerTitle" className="form-label">Banner Title</label>
              <input
                type="text"
                className="form-control"
                id="bannerTitle"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="mb-3">
              <label htmlFor="bannerDescription" className="form-label">Description</label>
              <textarea
                className="form-control"
                id="bannerDescription"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="buttonText" className="form-label">Button Text (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  id="buttonText"
                  name="buttonText"
                  value={formData.buttonText}
                  onChange={handleInputChange}
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="buttonUrl" className="form-label">Button URL (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  id="buttonUrl"
                  name="buttonUrl"
                  value={formData.buttonUrl}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="mb-3">
              <label htmlFor="bannerImage" className="form-label">Banner Image</label>
              <input
                type="file"
                className="form-control"
                id="bannerImage"
                onChange={handleFileChange}
                accept="image/*"
                {...(!editingId && !selectedFile ? { required: true } : {})}
              />
              {previewImage && (
                <div className="mt-2">
                  <img 
                    src={previewImage} 
                    alt="Banner Preview" 
                    className="img-thumbnail mt-2" 
                    style={{ maxHeight: '200px' }}
                  />
                </div>
              )}
            </div>
            
            <div className="mb-3 form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="isActive"
                name="isActive"
                checked={formData.isActive}
                onChange={handleInputChange}
              />
              <label className="form-check-label" htmlFor="isActive">
                Active
              </label>
            </div>
            
            <div className="d-flex gap-2 justify-content-end">
              {editingId && (
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Banner" : "Add Banner"}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <div className="card shadow-sm">
        <div className="card-header bg-light">
          <h5 className="mb-0">Manage Banners</h5>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : banners.length === 0 ? (
            <div className="alert alert-info" role="alert">
              No banners found. Create your first banner above.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th scope="col">Image</th>
                    <th scope="col">Title</th>
                    <th scope="col">Description</th>
                    <th scope="col">Status</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {banners.map((banner) => (
                    <tr key={banner._id}>
                      <td>
                        {banner.imageUrl ? (
                          <img 
                            src={banner.imageUrl} 
                            alt={banner.title} 
                            className="img-thumbnail" 
                            style={{ width: '80px', height: '50px', objectFit: 'cover' }}
                          />
                        ) : (
                          <div className="bg-light text-center" style={{ width: '80px', height: '50px' }}>
                            No Image
                          </div>
                        )}
                      </td>
                      <td>{banner.title}</td>
                      <td>{banner.description.substring(0, 50)}...</td>
                      <td>
                        <span className={`badge ${banner.isActive ? 'bg-success' : 'bg-secondary'}`}>
                          {banner.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group" role="group">
                          <button 
                            type="button" 
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(banner)}
                          >
                            Edit
                          </button>
                          <button 
                            type="button" 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(banner._id)}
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
          )}
        </div>
      </div>
    </div>
  );
};

export default AppearanceSettings;