import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CTASectionAdmin = () => {
    const [formData, setFormData] = useState({
        tagline: "",
        title: "",
        description: "",
        buttonText: "",
        buttonLink: ""
    });
    const [loading, setLoading] = useState(true);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const fetchCTAData = async () => {
            try {
                const response = await axios.get('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/cta-section');
                if (response.data.success && response.data.data) {
                    // Only extract the text fields we need for the admin interface
                    const { tagline, title, description, buttonText, buttonLink } = response.data.data;
                    setFormData({ tagline, title, description, buttonText, buttonLink });
                }
            } catch (error) {
                console.error("Error fetching CTA section data:", error);
                setErrorMessage("Failed to load CTA section data");
            } finally {
                setLoading(false);
            }
        };

        fetchCTAData();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMessage("");
        setErrorMessage("");

        try {
            // Get the current data first to preserve shape data
            const currentData = await axios.get('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/cta-section');
            const existingData = currentData.data.data || {};
            
            // Merge the form data with existing data, preserving shapes
            const updatedData = {
                ...existingData,
                ...formData,
                updatedAt: new Date()
            };
            
            const response = await axios.put('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/cta-section', updatedData);
            if (response.data.success) {
                setSuccessMessage("CTA section updated successfully!");
                window.scrollTo(0, 0);
            }
        } catch (error) {
            console.error("Error updating CTA section:", error);
            setErrorMessage("Failed to update CTA section");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = async () => {
        setLoading(true);
        setSuccessMessage("");
        setErrorMessage("");

        try {
            const response = await axios.post('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/cta-section/reset');
            if (response.data.success) {
                // Fetch the default data
                const getResponse = await axios.get('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/cta-section');
                if (getResponse.data.success && getResponse.data.data) {
                    const { tagline, title, description, buttonText, buttonLink } = getResponse.data.data;
                    setFormData({ tagline, title, description, buttonText, buttonLink });
                }
                setSuccessMessage("CTA section reset to default!");
                window.scrollTo(0, 0);
            }
        } catch (error) {
            console.error("Error resetting CTA section:", error);
            setErrorMessage("Failed to reset CTA section");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '200px'
            }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            maxWidth: '900px',
            margin: '20px auto'
        }}>
            <h2 style={{
                color: '#343a40',
                marginBottom: '25px',
                paddingBottom: '15px',
                borderBottom: '1px solid #dee2e6',
                fontSize: '24px',
                fontWeight: '600'
            }}>Edit CTA Section</h2>
            
            {successMessage && (
                <div className="alert alert-success" style={{
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '20px'
                }}>
                    <i className="bi bi-check-circle-fill me-2"></i>
                    {successMessage}
                </div>
            )}
            
            {errorMessage && (
                <div className="alert alert-danger" style={{
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '20px'
                }}>
                    <i className="bi bi-exclamation-circle-fill me-2"></i>
                    {errorMessage}
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="form-label" style={{
                        fontWeight: '500',
                        color: '#495057',
                        marginBottom: '8px'
                    }}>Tagline:</label>
                    <input
                        type="text"
                        name="tagline"
                        value={formData.tagline}
                        onChange={handleInputChange}
                        className="form-control"
                        style={{
                            padding: '12px',
                            borderRadius: '6px',
                            border: '1px solid #ced4da',
                            fontSize: '16px',
                            transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
                        }}
                    />
                </div>
                
                <div className="mb-4">
                    <label className="form-label" style={{
                        fontWeight: '500',
                        color: '#495057',
                        marginBottom: '8px'
                    }}>Title (HTML allowed):</label>
                    <textarea
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className="form-control"
                        rows="3"
                        style={{
                            padding: '12px',
                            borderRadius: '6px',
                            border: '1px solid #ced4da',
                            fontSize: '16px',
                            transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
                        }}
                    />
                    <small className="form-text text-muted" style={{
                        fontSize: '14px',
                        marginTop: '6px',
                        display: 'block'
                    }}>
                        Use &lt;br&gt; tags for line breaks
                    </small>
                </div>
                
                <div className="mb-4">
                    <label className="form-label" style={{
                        fontWeight: '500',
                        color: '#495057',
                        marginBottom: '8px'
                    }}>Description (HTML allowed):</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        className="form-control"
                        rows="4"
                        style={{
                            padding: '12px',
                            borderRadius: '6px',
                            border: '1px solid #ced4da',
                            fontSize: '16px',
                            transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
                        }}
                    />
                    <small className="form-text text-muted" style={{
                        fontSize: '14px',
                        marginTop: '6px',
                        display: 'block'
                    }}>
                        Use &lt;br&gt; tags for line breaks and &amp;amp; for ampersands
                    </small>
                </div>
                
                <div className="row g-3 mb-4">
                    <div className="col-md-6">
                        <label className="form-label" style={{
                            fontWeight: '500',
                            color: '#495057',
                            marginBottom: '8px'
                        }}>Button Text:</label>
                        <input
                            type="text"
                            name="buttonText"
                            value={formData.buttonText}
                            onChange={handleInputChange}
                            className="form-control"
                            style={{
                                padding: '12px',
                                borderRadius: '6px',
                                border: '1px solid #ced4da',
                                fontSize: '16px',
                                transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
                            }}
                        />
                    </div>
                    
                    <div className="col-md-6">
                        <label className="form-label" style={{
                            fontWeight: '500',
                            color: '#495057',
                            marginBottom: '8px'
                        }}>Button Link:</label>
                        <input
                            type="text"
                            name="buttonLink"
                            value={formData.buttonLink}
                            onChange={handleInputChange}
                            className="form-control"
                            style={{
                                padding: '12px',
                                borderRadius: '6px',
                                border: '1px solid #ced4da',
                                fontSize: '16px',
                                transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out'
                            }}
                        />
                    </div>
                </div>
                
                <div className="d-flex gap-3 mt-4 pt-3" style={{
                    borderTop: '1px solid #dee2e6'
                }}>
                    <button 
                        type="submit" 
                        className="btn btn-primary"
                        style={{
                            padding: '12px 24px',
                            borderRadius: '6px',
                            fontWeight: '500',
                            fontSize: '16px',
                            backgroundColor: '#0d6efd',
                            border: 'none',
                            transition: 'all 0.2s ease-in-out'
                        }}
                    >
                        <i className="bi bi-save me-2"></i>
                        Save Changes
                    </button>
                    <button 
                        type="button" 
                        className="btn btn-outline-secondary"
                        onClick={handleReset}
                        style={{
                            padding: '12px 24px',
                            borderRadius: '6px',
                            fontWeight: '500',
                            fontSize: '16px',
                            backgroundColor: 'transparent',
                            borderColor: '#6c757d',
                            transition: 'all 0.2s ease-in-out'
                        }}
                    >
                        <i className="bi bi-arrow-counterclockwise me-2"></i>
                        Reset to Default
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CTASectionAdmin;