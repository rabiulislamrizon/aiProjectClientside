import React, { useState, useEffect } from "react";

const GalleryAdminPanel = () => {
  const [galleryData, setGalleryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    fetchGalleryData();
  }, []);

  const fetchGalleryData = async () => {
    try {
      const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/gallery-section');
      if (!response.ok) throw new Error('Failed to fetch gallery data');
      const result = await response.json();
      if (result.success) {
        setGalleryData(result.data);
      } else {
        throw new Error(result.message || 'Failed to fetch gallery data');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setGalleryData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (index, field, value) => {
    setGalleryData(prev => {
      const newImages = [...prev.images];
      newImages[index] = { ...newImages[index], [field]: value };
      return { ...prev, images: newImages };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    
    try {
      const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/gallery-section', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(galleryData),
      });
      
      if (!response.ok) throw new Error('Failed to save gallery data');
      
      const result = await response.json();
      if (result.success) {
        setSaveSuccess(true);
        // Clear success message after 3 seconds
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        throw new Error(result.message || 'Failed to save gallery data');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Are you sure you want to reset to default settings?')) return;
    
    setSaving(true);
    try {
      const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/gallery-section/reset', {
        method: 'POST',
      });
      
      if (!response.ok) throw new Error('Failed to reset gallery data');
      
      const result = await response.json();
      if (result.success) {
        setGalleryData(result.data);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        throw new Error(result.message || 'Failed to reset gallery data');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async () => {
    setSaving(true);
    try {
      const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/gallery-section/toggle', {
        method: 'PATCH',
      });
      
      if (!response.ok) throw new Error('Failed to toggle gallery status');
      
      const result = await response.json();
      if (result.success) {
        setGalleryData(result.data);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        throw new Error(result.message || 'Failed to toggle gallery status');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading admin panel...</div>;
  if (error) return <div className="alert alert-danger">Error: {error}</div>;
  if (!galleryData) return <div>No gallery data available</div>;

  return (
    <div className="container my-5">
      <h2 className="mb-4">Gallery Section Admin Panel</h2>
      
      {saveSuccess && (
        <div className="alert alert-success">Changes saved successfully!</div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="form-group mb-3">
              <label htmlFor="titleOne">Title One</label>
              <input
                type="text"
                className="form-control"
                id="titleOne"
                name="titleOne"
                value={galleryData.titleOne}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group mb-3">
              <label htmlFor="titleTwo">Title Two</label>
              <input
                type="text"
                className="form-control"
                id="titleTwo"
                name="titleTwo"
                value={galleryData.titleTwo}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
        </div>
        
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="form-group mb-3">
              <label htmlFor="buttonText">Button Text</label>
              <input
                type="text"
                className="form-control"
                id="buttonText"
                name="buttonText"
                value={galleryData.buttonText}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group mb-3">
              <label htmlFor="buttonLink">Button Link</label>
              <input
                type="text"
                className="form-control"
                id="buttonLink"
                name="buttonLink"
                value={galleryData.buttonLink}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>
        
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Gallery Images</h4>
            <div>
              <button 
                type="button" 
                className={`btn ${galleryData.isActive ? 'btn-warning' : 'btn-success'} me-2`}
                onClick={handleToggleActive}
              >
                {galleryData.isActive ? 'Deactivate Gallery' : 'Activate Gallery'}
              </button>
              <button 
                type="button" 
                className="btn btn-danger"
                onClick={handleReset}
              >
                Reset to Default
              </button>
            </div>
          </div>
          
          <div className="row">
            {galleryData.images.map((image, index) => (
              <div key={image.id} className="col-md-4 mb-4">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">Image {index + 1}</h5>
                    <div className="form-group mb-3">
                      <label>Image URL</label>
                      <input
                        type="text"
                        className="form-control"
                        value={image.url}
                        onChange={(e) => handleImageChange(index, 'url', e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label>Alt Text</label>
                      <input
                        type="text"
                        className="form-control"
                        value={image.alt}
                        onChange={(e) => handleImageChange(index, 'alt', e.target.value)}
                        required
                      />
                    </div>
                    <div className="text-center">
                      <img 
                        src={image.url} 
                        alt={image.alt} 
                        className="img-fluid" 
                        style={{ maxHeight: '150px' }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/600x400?text=Image+Not+Found';
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="d-flex justify-content-end">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default GalleryAdminPanel;