import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CollaborationSectionAdmin = () => {
    const [sectionData, setSectionData] = useState({
        subTitle: "",
        title: "",
        mainIcon: "",
        mainIconShape: "",
        starIcons: [],
        shapes: [],
        collaborationIcons: []
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.get('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/collaboration-section');
            if (response.data.success) {
                setSectionData(response.data.data);
            }
            setLoading(false);
        } catch (err) {
            console.error("Error fetching collaboration section data:", err);
            setError("Failed to load section data");
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSaving(true);
            setError(null);
            setSuccess(null);
            
            const response = await axios.put('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/collaboration-section', sectionData);
            if (response.data.success) {
                setSuccess("Section updated successfully!");
            }
            setSaving(false);
        } catch (err) {
            console.error("Error updating collaboration section:", err);
            setError("Failed to update section data");
            setSaving(false);
        }
    };

    const handleReset = async () => {
        try {
            if (window.confirm("Are you sure you want to reset to default values?")) {
                setSaving(true);
                setError(null);
                setSuccess(null);
                
                const response = await axios.post('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/collaboration-section/reset');
                if (response.data.success) {
                    setSuccess("Section reset successfully!");
                    await fetchData();
                }
                setSaving(false);
            }
        } catch (err) {
            console.error("Error resetting collaboration section:", err);
            setError("Failed to reset section data");
            setSaving(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSectionData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleIconChange = (type, id, value) => {
        setSectionData(prev => {
            const items = [...prev[type]];
            const index = items.findIndex(item => item.id === id);
            if (index !== -1) {
                items[index] = { ...items[index], image: value };
            }
            return {
                ...prev,
                [type]: items
            };
        });
    };

    if (loading) return <div className="admin-loading">Loading section data...</div>;

    return (
        <div className="admin-panel">
            <h2 className='text-light'>Edit Collaboration Section</h2>
            
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Sub Title</label>
                    <input 
                        type="text" 
                        name="subTitle" 
                        value={sectionData.subTitle} 
                        onChange={handleChange} 
                        className="form-control" 
                    />
                </div>
                
                <div className="form-group">
                    <label>Title (HTML allowed)</label>
                    <textarea 
                        name="title" 
                        value={sectionData.title} 
                        onChange={handleChange} 
                        className="form-control" 
                        rows="3"
                    />
                </div>
                
                <div className="form-group">
                    <label>Main Icon URL</label>
                    <input 
                        type="text" 
                        name="mainIcon" 
                        value={sectionData.mainIcon} 
                        onChange={handleChange} 
                        className="form-control" 
                    />
                    {sectionData.mainIcon && (
                        <div className="image-preview mt-2">
                            <img src={sectionData.mainIcon} alt="Preview" style={{maxHeight: '60px'}} />
                        </div>
                    )}
                </div>
                <h4 className='text-light'>Collaboration Icons</h4>
                {sectionData.collaborationIcons && sectionData.collaborationIcons.map(icon => (
                    <div key={icon.id} className="card mb-3">
                        <div className="card-body">
                            <h5>Icon #{icon.id}</h5>
                            <div className="form-group">
                                <label>Image URL</label>
                                <input 
                                    type="text" 
                                    value={icon.image} 
                                    onChange={(e) => handleIconChange('collaborationIcons', icon.id, e.target.value)} 
                                    className="form-control" 
                                />
                                {icon.image && (
                                    <div className="image-preview mt-2">
                                        <img src={icon.image} alt="Preview" style={{maxHeight: '60px'}} />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                
                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button type="button" className="btn btn-secondary ml-2" onClick={handleReset} disabled={saving}>
                        Reset to Default
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CollaborationSectionAdmin;