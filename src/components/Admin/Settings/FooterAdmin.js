import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const FooterAdmin = () => {
  const [footerData, setFooterData] = useState({
    logo: { src: "", alt: "" },
    description: "",
    companyLinks: [],
    resourceLinks: [],
    newsletterTitle: "",
    newsletterPlaceholder: "",
    socialLinks: [],
    copyright: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Inline styles
  const styles = {
    container: {
      backgroundColor: "#fff",
      borderRadius: "8px",
      boxShadow: "0 0 20px rgba(0,0,0,0.05)",
      padding: "30px",
      maxWidth: "1200px",
      margin: "20px auto",
    },
    header: {
      borderBottom: "1px solid #eaeaea",
      paddingBottom: "15px",
      marginBottom: "25px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    heading: {
      fontSize: "24px",
      fontWeight: "600",
      color: "#333",
      margin: "0",
    },
    section: {
      backgroundColor: "#f9f9f9",
      borderRadius: "6px",
      padding: "20px",
      marginBottom: "25px",
      borderLeft: "4px solid #007bff",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "500",
      marginBottom: "20px",
      color: "#444",
    },
    formGroup: {
      marginBottom: "20px",
    },
    formRow: {
      display: "flex",
      flexWrap: "wrap",
      margin: "0 -10px 15px -10px",
      alignItems: "center",
    },
    formCol: {
      flex: "1 1 250px",
      padding: "0 10px",
    },
    input: {
      width: "100%",
      padding: "10px 15px",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontSize: "14px",
      transition: "border-color 0.2s ease",
    },
    textarea: {
      width: "100%",
      padding: "10px 15px",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontSize: "14px",
      minHeight: "100px",
      resize: "vertical",
    },
    label: {
      display: "block",
      marginBottom: "8px",
      fontWeight: "500",
      fontSize: "14px",
      color: "#555",
    },
    addButton: {
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      padding: "8px 16px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
      transition: "background-color 0.2s ease",
    },
    removeButton: {
      backgroundColor: "#dc3545",
      color: "white",
      border: "none",
      padding: "8px 12px",
      borderRadius: "4px",
      marginLeft: "10px",
      cursor: "pointer",
      fontSize: "13px",
      transition: "background-color 0.2s ease",
      display: "flex",
      alignItems: "center",
    },
    actionButtons: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "15px",
      marginTop: "30px",
    },
    saveButton: {
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      padding: "12px 24px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "500",
      transition: "background-color 0.2s ease",
    },
    resetButton: {
      backgroundColor: "#ffc107",
      color: "#333",
      border: "none",
      padding: "12px 24px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "500",
      transition: "background-color 0.2s ease",
    },
    linkGroup: {
      backgroundColor: "#fff",
      padding: "15px",
      borderRadius: "4px",
      marginBottom: "15px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    },
    loading: {
      textAlign: "center",
      padding: "50px 0",
      fontSize: "18px",
      color: "#777",
    },
    error: {
      backgroundColor: "#f8d7da",
      color: "#721c24",
      padding: "15px",
      borderRadius: "4px",
      marginBottom: "20px",
      fontSize: "16px",
    },
  };

  useEffect(() => {
    fetchFooterData();
  }, []);

  const fetchFooterData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/footer-section"
      );
      if (response.data.success) {
        setFooterData(response.data.data);
      } else {
        setError("Failed to fetch footer data");
      }
    } catch (err) {
      console.error("Error fetching footer data:", err);
      setError("Error fetching footer data");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFooterData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogoChange = (e) => {
    const { name, value } = e.target;
    setFooterData((prev) => ({
      ...prev,
      logo: {
        ...prev.logo,
        [name]: value,
      },
    }));
  };

  const handleLinkChange = (type, id, field, value) => {
    setFooterData((prev) => ({
      ...prev,
      [type]: prev[type].map((link) =>
        link.id === id ? { ...link, [field]: value } : link
      ),
    }));
  };

  const addLink = (type) => {
    const newId =
      footerData[type].length > 0
        ? Math.max(...footerData[type].map((link) => link.id)) + 1
        : 1;

    setFooterData((prev) => ({
      ...prev,
      [type]: [...prev[type], { id: newId, text: "", url: "" }],
    }));
  };

  const removeLink = (type, id) => {
    setFooterData((prev) => ({
      ...prev,
      [type]: prev[type].filter((link) => link.id !== id),
    }));
  };

  const handleSocialChange = (id, field, value) => {
    setFooterData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((link) =>
        link.id === id ? { ...link, [field]: value } : link
      ),
    }));
  };

  const addSocialLink = () => {
    const newId =
      footerData.socialLinks.length > 0
        ? Math.max(...footerData.socialLinks.map((link) => link.id)) + 1
        : 1;

    setFooterData((prev) => ({
      ...prev,
      socialLinks: [
        ...prev.socialLinks,
        { id: newId, icon: "icon-social-1", url: "#" },
      ],
    }));
  };

  const removeSocialLink = (id) => {
    setFooterData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((link) => link.id !== id),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const response = await axios.put(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/footer-section",
        footerData
      );
      if (response.data.success) {
        toast.success("Footer section updated successfully");
      } else {
        toast.error("Failed to update footer section");
      }
    } catch (err) {
      console.error("Error updating footer section:", err);
      toast.error("Error updating footer section");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    try {
      setSaving(true);
      const response = await axios.post(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/footer-section/reset"
      );
      if (response.data.success) {
        toast.success("Footer section reset successfully");
        fetchFooterData();
      } else {
        toast.error("Failed to reset footer section");
      }
    } catch (err) {
      console.error("Error resetting footer section:", err);
      toast.error("Error resetting footer section");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div style={styles.loading}>
        <div className="container py-5 text-center mt-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden"></span>
          </div>
        </div>
      </div>
    );

  if (error)
    return (
      <div style={styles.error}>
        <i className="fas fa-exclamation-circle mr-2"></i>
        Error: {error}
      </div>
    );

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.heading}>Footer Section Editor</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Logo & Description</h3>
          <div style={styles.formGroup}>
            <label style={styles.label}>Logo Image Path:</label>
            <input
              type="text"
              name="src"
              value={footerData.logo.src}
              onChange={handleLogoChange}
              style={styles.input}
              placeholder="Enter path to logo image"
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Description:</label>
            <textarea
              name="description"
              value={footerData.description}
              onChange={handleChange}
              style={styles.textarea}
              placeholder="Enter footer description"
              rows="3"
            />
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Company Links</h3>
          {footerData.companyLinks.map((link) => (
            <div key={link.id} style={styles.linkGroup}>
              <div style={styles.formRow}>
                <div style={styles.formCol}>
                  <input
                    type="text"
                    value={link.text}
                    onChange={(e) =>
                      handleLinkChange(
                        "companyLinks",
                        link.id,
                        "text",
                        e.target.value
                      )
                    }
                    placeholder="Link Text"
                    style={styles.input}
                  />
                </div>
                <div style={styles.formCol}>
                  <input
                    type="text"
                    value={link.url}
                    onChange={(e) =>
                      handleLinkChange(
                        "companyLinks",
                        link.id,
                        "url",
                        e.target.value
                      )
                    }
                    placeholder="URL"
                    style={styles.input}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeLink("companyLinks", link.id)}
                  style={styles.removeButton}
                >
                  <i className="fas fa-trash-alt mr-1"></i> Remove
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addLink("companyLinks")}
            style={styles.addButton}
          >
            <i className="fas fa-plus mr-1"></i> Add Company Link
          </button>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Resource Links</h3>
          {footerData.resourceLinks.map((link) => (
            <div key={link.id} style={styles.linkGroup}>
              <div style={styles.formRow}>
                <div style={styles.formCol}>
                  <input
                    type="text"
                    value={link.text}
                    onChange={(e) =>
                      handleLinkChange(
                        "resourceLinks",
                        link.id,
                        "text",
                        e.target.value
                      )
                    }
                    placeholder="Link Text"
                    style={styles.input}
                  />
                </div>
                <div style={styles.formCol}>
                  <input
                    type="text"
                    value={link.url}
                    onChange={(e) =>
                      handleLinkChange(
                        "resourceLinks",
                        link.id,
                        "url",
                        e.target.value
                      )
                    }
                    placeholder="URL"
                    style={styles.input}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeLink("resourceLinks", link.id)}
                  style={styles.removeButton}
                >
                  <i className="fas fa-trash-alt mr-1"></i> Remove
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addLink("resourceLinks")}
            style={styles.addButton}
          >
            <i className="fas fa-plus mr-1"></i> Add Resource Link
          </button>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Social Section</h3>
          <div style={styles.formGroup}>
            <label style={styles.label}>Social Title:</label>
            <input
              type="text"
              name="newsletterTitle"
              value={footerData.newsletterTitle}
              onChange={handleChange}
              style={styles.input}
              placeholder="Enter newsletter title"
            />
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Social Links</h3>
          {footerData.socialLinks.map((social) => (
            <div key={social.id} style={styles.linkGroup}>
              <div style={styles.formRow}>
                <div style={styles.formCol}>
                  <input
                    type="text"
                    value={social.icon}
                    onChange={(e) =>
                      handleSocialChange(social.id, "icon", e.target.value)
                    }
                    placeholder="Icon Class"
                    style={styles.input}
                  />
                </div>
                <div style={styles.formCol}>
                  <input
                    type="text"
                    value={social.url}
                    onChange={(e) =>
                      handleSocialChange(social.id, "url", e.target.value)
                    }
                    placeholder="URL"
                    style={styles.input}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeSocialLink(social.id)}
                  style={styles.removeButton}
                >
                  <i className="fas fa-trash-alt mr-1"></i> Remove
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addSocialLink}
            style={styles.addButton}
          >
            <i className="fas fa-plus mr-1"></i> Add Social Link
          </button>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Copyright</h3>
          <div style={styles.formGroup}>
            <input
              type="text"
              name="copyright"
              value={footerData.copyright}
              onChange={handleChange}
              style={styles.input}
              placeholder="Enter copyright text"
            />
          </div>
        </div>

        <div style={styles.actionButtons}>
          <button
            type="button"
            onClick={handleReset}
            style={styles.resetButton}
            disabled={saving}
          >
            {saving ? "Processing..." : "Reset to Default"}
          </button>
          <button type="submit" style={styles.saveButton} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FooterAdmin;
