import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const BrandSectionAdmin = () => {
    const [brandData, setBrandData] = useState({
        title: {
            prefix: "",
            count: 0,
            suffix: ""
        },
        shapes: [],
        brandLogos: []
    });
    const [loading, setLoading] = useState(true);
    const [savingTitle, setSavingTitle] = useState(false);
    const [savingIds, setSavingIds] = useState({
        logos: {},
        shapes: {}
    });
    const [resetLoading, setResetLoading] = useState(false);

    const fetchBrandData = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/brand-section`);
            const result = await response.json();
            
            if (result.success && result.data) {
                setBrandData(result.data);
                // Silent success - no need for toast here as this runs on component mount
            } else {
                console.error('Failed to load brand section data:', result.message || 'No data received');
                toast.error('Failed to load brand section data');
            }
        } catch (error) {
            console.error('Error fetching brand data:', error);
            toast.error('Error loading brand section data');
        } finally {
            setLoading(false);
        }
    }, []);

    // Add useEffect to call fetchBrandData on component mount
    useEffect(() => {
        fetchBrandData();
    }, [fetchBrandData]);

    const handleTitleChange = (e) => {
        const { name, value } = e.target;
        setBrandData({
            ...brandData,
            title: {
                ...brandData.title,
                [name]: name === 'count' ? parseFloat(value) : value
            }
        });
    };

    const saveTitle = async () => {
        // Validate title fields
        if (!brandData.title.prefix || !brandData.title.suffix) {
            toast.warning('Please fill in all title fields');
            return;
        }

        try {
            setSavingTitle(true);
            const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/brand-section/title', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(brandData.title),
            });
            
            const result = await response.json();
            
            if (result.success) {
                toast.success('Title section updated successfully!');
            } else {
                toast.error(result.message || 'Failed to update title');
            }
        } catch (error) {
            console.error('Error saving title:', error);
            toast.error('Network error while updating title');
        } finally {
            setSavingTitle(false);
        }
    };

    // Update logo image URL in state
    const handleLogoUrlChange = (id, imageUrl) => {
        // Convert id to number to ensure type consistency
        const numId = parseInt(id);
        const updatedLogos = brandData.brandLogos.map(logo => 
            logo.id === numId ? { ...logo, imageUrl } : logo
        );
        
        setBrandData({
            ...brandData,
            brandLogos: updatedLogos
        });
    };

    // Update shape image URL in state
    const handleShapeUrlChange = (id, imageUrl) => {
        // Convert id to number to ensure type consistency
        const numId = parseInt(id);
        const updatedShapes = brandData.shapes.map(shape => 
            shape.id === numId ? { ...shape, imageUrl } : shape
        );
        
        setBrandData({
            ...brandData,
            shapes: updatedShapes
        });
    };

    // Save logo image URL to server
    const saveLogoUrl = async (id) => {
        const numId = parseInt(id);
        const logo = brandData.brandLogos.find(logo => logo.id === numId);
        if (!logo) {
            toast.error(`Logo with ID ${id} not found`);
            return;
        }

        // Check if the URL is valid
        if (!logo.imageUrl || logo.imageUrl.trim() === '') {
            toast.warning('Please enter a valid image URL');
            return;
        }

        try {
            // Set this specific logo's loading state to true
            setSavingIds(prev => ({
                ...prev,
                logos: { ...prev.logos, [numId]: true }
            }));
            
            // Using the numeric ID for the API call
            const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/brand-section/logo/${numId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ imageUrl: logo.imageUrl }),
            });
            
            const result = await response.json();
            
            if (result.success) {
                toast.success(`Logo ${numId} updated successfully!`);
            } else {
                toast.error(result.message || `Failed to update logo ${numId}`);
                // Don't refresh data if the update fails to prevent losing user input
            }
        } catch (error) {
            console.error(`Error updating logo ${numId}:`, error);
            toast.error(`Network error while updating logo ${numId}`);
        } finally {
            // Clear this specific logo's loading state
            setSavingIds(prev => ({
                ...prev,
                logos: { ...prev.logos, [numId]: false }
            }));
        }
    };

    // Save shape image URL to server
    const saveShapeUrl = async (id) => {
        const numId = parseInt(id);
        const shape = brandData.shapes.find(shape => shape.id === numId);
        if (!shape) {
            toast.error(`Shape with ID ${id} not found`);
            return;
        }

        // Check if the URL is valid
        if (!shape.imageUrl || shape.imageUrl.trim() === '') {
            toast.warning('Please enter a valid image URL');
            return;
        }

        try {
            // Set this specific shape's loading state to true
            setSavingIds(prev => ({
                ...prev,
                shapes: { ...prev.shapes, [numId]: true }
            }));
            
            // Using the numeric ID for the API call
            const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/brand-section/shape/${numId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ imageUrl: shape.imageUrl }),
            });
            
            const result = await response.json();
            
            if (result.success) {
                toast.success(`Shape ${numId} updated successfully!`);
            } else {
                toast.error(result.message || `Failed to update shape ${numId}`);
                // Don't refresh data if the update fails to prevent losing user input
            }
        } catch (error) {
            console.error(`Error updating shape ${numId}:`, error);
            toast.error(`Network error while updating shape ${numId}`);
        } finally {
            // Clear this specific shape's loading state
            setSavingIds(prev => ({
                ...prev,
                shapes: { ...prev.shapes, [numId]: false }
            }));
        }
    };

    // Reset brand section to default
    const resetToDefault = async () => {
        if (!window.confirm('Are you sure you want to reset all brand section data to default? This action cannot be undone.')) {
            return;
        }
        
        try {
            setResetLoading(true);
            toast.info('Resetting brand section data...');
            
            const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/brand-section/reset', {
                method: 'POST',
            });
            
            const result = await response.json();
            
            if (result.success) {
                toast.success('Brand section reset to default successfully!');
                // Clear all saving states to ensure clean state
                setSavingIds({ logos: {}, shapes: {} });
                setSavingTitle(false);
                // Fetch fresh data
                await fetchBrandData();
            } else {
                toast.error(result.message || 'Failed to reset brand section');
            }
        } catch (error) {
            console.error('Error resetting brand section:', error);
            toast.error('Network error while resetting brand section');
        } finally {
            setResetLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <span className="ms-3">Loading brand section data...</span>
            </div>
        );
    }

    return (
        <div className="container-fluid py-4">
            <style>
                {`
                    .card {
                        border-radius: 0.75rem;
                        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                        transition: box-shadow 0.3s ease;
                    }
                    .card:hover {
                        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
                    }
                    .section-title {
                        border-left: 4px solid #0d6efd;
                        padding-left: 0.75rem;
                    }
                    .preview-image {
                        max-height: 100px;
                        max-width: 100%;
                        object-fit: contain;
                    }
                    .image-preview {
                        background-color: #f8f9fa;
                        border: 1px dashed #dee2e6;
                        border-radius: 0.5rem;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        height: 120px;
                        margin-bottom: 1rem;
                    }
                    .btn-save {
                        border: 1px solid #0d6efd;
                        background-color: #0d6efd;
                        color: #fff;
                        transition: all 0.2s ease;
                    }
                    .btn-save:hover {
                        background-color: #0b5ed7;
                    }
                `}
            </style>
            
            <div className="row mb-4">
                <div className="col-12">
                    <h1 className="display-6 fw-bold text-primary mb-4">Brand Section Editor</h1>
                </div>
            </div>
            
            {/* Title Section */}
            <div className="card mb-4">
                <div className="card-header bg-white pt-4 pb-2">
                    <h2 className="h4 section-title mb-0">Title Section</h2>
                </div>
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-4">
                            <label htmlFor="prefixInput" className="form-label fw-medium">Prefix Text:</label>
                            <input 
                                type="text" 
                                className="form-control"
                                id="prefixInput"
                                name="prefix" 
                                value={brandData.title.prefix} 
                                onChange={handleTitleChange}
                            />
                        </div>
                        
                        <div className="col-md-4">
                            <label htmlFor="countInput" className="form-label fw-medium">Count Value:</label>
                            <input 
                                type="number" 
                                className="form-control"
                                id="countInput"
                                name="count" 
                                value={brandData.title.count} 
                                onChange={handleTitleChange}
                                step="0.1"
                            />
                        </div>
                        
                        <div className="col-md-4">
                            <label htmlFor="suffixInput" className="form-label fw-medium">Suffix Text:</label>
                            <input 
                                type="text" 
                                className="form-control"
                                id="suffixInput"
                                name="suffix" 
                                value={brandData.title.suffix} 
                                onChange={handleTitleChange}
                            />
                        </div>
                    </div>
                </div>
                <div className="card-footer bg-white d-flex justify-content-end py-3">
                    <button 
                        className="btn btn-primary px-4"
                        onClick={saveTitle} 
                        disabled={savingTitle}
                    >
                        {savingTitle ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Saving...
                            </>
                        ) : 'Save Title'}
                    </button>
                </div>
            </div>
            
            {/* Brand Logos Section */}
            <div className="card mb-4">
                <div className="card-header bg-white pt-4 pb-2">
                    <h2 className="h4 section-title mb-0">Brand Logos</h2>
                </div>
                <div className="card-body">
                    <h3 className="h5 mb-3">Row 1</h3>
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-4">
                        {brandData.brandLogos
                            .filter(logo => logo.row === 1)
                            .map(logo => (
                                <div className="col" key={logo.id}>
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="image-preview p-3">
                                            {logo.imageUrl ? (
                                                <img 
                                                    src={logo.imageUrl} 
                                                    alt={`Logo ${logo.id}`} 
                                                    className="preview-image"
                                                />
                                            ) : (
                                                <span className="text-muted">No image</span>
                                            )}
                                        </div>
                                        <div className="card-body pt-0">
                                            <h5 className="card-title mb-3 fs-6 fw-medium">Logo {logo.id}</h5>
                                            <div className="mb-3">
                                                <label htmlFor={`logoUrl${logo.id}`} className="form-label fw-medium">Image URL:</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control mb-2"
                                                    id={`logoUrl${logo.id}`}
                                                    value={logo.imageUrl || ''} 
                                                    onChange={(e) => handleLogoUrlChange(logo.id, e.target.value)}
                                                />
                                                <button
                                                    className="btn btn-save w-100 py-2"
                                                    onClick={() => saveLogoUrl(logo.id)}
                                                    disabled={savingIds.logos[logo.id]}
                                                >
                                                    {savingIds.logos[logo.id] ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                            Saving...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <i className="bi bi-save me-2"></i>Save URL
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                    
                    <h3 className="h5 mb-3">Row 2</h3>
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                        {brandData.brandLogos
                            .filter(logo => logo.row === 2)
                            .map(logo => (
                                <div className="col" key={logo.id}>
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="image-preview p-3">
                                            {logo.imageUrl ? (
                                                <img 
                                                    src={logo.imageUrl} 
                                                    alt={`Logo ${logo.id}`} 
                                                    className="preview-image"
                                                />
                                            ) : (
                                                <span className="text-muted">No image</span>
                                            )}
                                        </div>
                                        <div className="card-body pt-0">
                                            <h5 className="card-title mb-3 fs-6 fw-medium">Logo {logo.id}</h5>
                                            <div className="mb-3">
                                                <label htmlFor={`logoUrl${logo.id}`} className="form-label fw-medium">Image URL:</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control mb-2"
                                                    id={`logoUrl${logo.id}`}
                                                    value={logo.imageUrl || ''} 
                                                    onChange={(e) => handleLogoUrlChange(logo.id, e.target.value)}
                                                />
                                                <button
                                                    className="btn btn-save w-100 py-2"
                                                    onClick={() => saveLogoUrl(logo.id)}
                                                    disabled={savingIds.logos[logo.id]}
                                                >
                                                    {savingIds.logos[logo.id] ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                            Saving...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <i className="bi bi-save me-2"></i>Save URL
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
            
            {/* Bottom Actions */}
            <div className="d-flex justify-content-center mb-4">
                <button 
                    className="btn btn-outline-danger px-4 py-2"
                    onClick={resetToDefault}
                    disabled={resetLoading}
                >
                    {resetLoading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Processing...
                        </>
                    ) : (
                        <>
                            <i className="bi bi-arrow-counterclockwise me-2"></i>
                            Reset to Default
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default BrandSectionAdmin;