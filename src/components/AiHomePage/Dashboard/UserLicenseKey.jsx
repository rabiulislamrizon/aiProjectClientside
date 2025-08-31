import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaKey, FaCheckCircle, FaTimesCircle, FaSyncAlt } from "react-icons/fa";
import { useAuthState } from "react-firebase-hooks/auth";
import auth from "../../../firebase.init";

const UserLicenseKey = () => {
  const [licenseKey, setLicenseKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [validating, setValidating] = useState(false);
  const [activeLicense, setActiveLicense] = useState(null);
  const [keyError, setKeyError] = useState("");
  const [user] = useAuthState(auth);

  // Format license key with dashes
  const formatLicenseKey = (key) => {
    // Remove any non-alphanumeric characters first
    const cleaned = key.replace(/[^A-Z0-9]/gi, "").toUpperCase();
    
    // Add FB- prefix if not present
    let withPrefix = cleaned;
    if (!cleaned.startsWith("FB")) {
      withPrefix = "FB" + cleaned;
    }
    
    // Only format if we have enough characters (accounting for FB prefix)
    if (withPrefix.length <= 4) return withPrefix;
    
    // Format in groups of 4 characters
    let formatted = withPrefix.substring(0, 2); // FB prefix
    formatted += "-" + withPrefix.substring(2, 6);
    for (let i = 6; i < withPrefix.length; i += 4) {
      formatted += "-" + withPrefix.substring(i, Math.min(i + 4, withPrefix.length));
    }
    
    return formatted;
  };

  // Handle license key input
  const handleKeyChange = (e) => {
    const value = e.target.value;
    setLicenseKey(formatLicenseKey(value));
    setKeyError("");
  };

  // Fetch user's active license if exists
  const fetchActiveLicense = async () => {
    if (!user?.email) return;
    
    try {
      setLoading(true);
      
      // Fetch user's active license using email from Firebase auth
      const response = await axios.get(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/user-license/${user.email}`);
      if (response.data.success && response.data.license) {
        setActiveLicense(response.data.license);
      }
    } catch (error) {
      console.error("Error fetching active license:", error);
      // Don't show error toast as user might not have a license yet
    } finally {
      setLoading(false);
    }
  };

  // Validate and activate license key
  const validateLicenseKey = async (e) => {
    e.preventDefault();
    
    if (!licenseKey || licenseKey.replace(/-/g, "").length < 10) { // Allow for FB prefix
      setKeyError("Please enter a valid license key");
      return;
    }
    
    if (!user?.email) {
      setKeyError("User not logged in. Please log in to activate your license.");
      toast.error("User not logged in. Please log in to activate your license.");
      return;
    }
    
    try {
      setValidating(true);
      
      // Send the license key as is with formatting preserved
      const response = await axios.post("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/validate-license", {
        licenseKey: licenseKey,
        email: user.email
      });
      
      if (response.data.success) {
        toast.success("License key activated successfully!");
        setActiveLicense(response.data.license);
        setLicenseKey("");
      } else {
        setKeyError(response.data.message || "Invalid license key");
        toast.error(response.data.message || "Invalid license key");
      }
    } catch (error) {
      console.error("Error validating license key:", error);
      const errorMessage = error.response?.data?.message || "Failed to validate license key";
      setKeyError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setValidating(false);
    }
  };

  // Deactivate license key
  const deactivateLicense = async () => {
    if (!activeLicense || !user?.email) return;
    
    if (!window.confirm("Are you sure you want to deactivate this license? This will remove access to premium features.")) {
      return;
    }
    
    try {
      setLoading(true);
      
      // Call API to deactivate license
      const response = await axios.post("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/deactivate-license", {
        licenseId: activeLicense._id,
        email: user.email
      });
      
      if (response.data.success) {
        toast.success("License deactivated successfully");
        setActiveLicense(null);
      } else {
        toast.error(response.data.message || "Failed to deactivate license");
      }
    } catch (error) {
      console.error("Error deactivating license:", error);
      toast.error(error.response?.data?.message || "Failed to deactivate license");
    } finally {
      setLoading(false);
    }
  };

  // Initialize - refetch license when user changes
  useEffect(() => {
    if (user) {
      fetchActiveLicense();
    } else {
      setActiveLicense(null);
    }
  }, [user]);

  // Render status badge based on license status
  const renderStatusBadge = (status) => {
    const badges = {
      active: { class: "bg-success", icon: <FaCheckCircle className="me-1" />, text: "Active" },
      expired: { class: "bg-danger", icon: <FaTimesCircle className="me-1" />, text: "Expired" },
      pending: { class: "bg-warning text-dark", icon: <FaSyncAlt className="me-1" />, text: "Pending" }
    };
    
    const badge = badges[status] || badges.pending;
    
    return (
      <span className={`badge ${badge.class}`}>
        {badge.icon} {badge.text}
      </span>
    );
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-12 col-lg-12">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h5 className="m-0 d-flex align-items-center">
                <FaKey className="me-2" /> License Key Management
              </h5>
            </div>
            
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-2 text-muted">Loading license information...</p>
                </div>
              ) : activeLicense ? (
                <div>
                  <div className="alert alert-info">
                    <h6>Active License Information</h6>
                    <hr />
                    
                    <div className="row">
                      <div className="col-md-6">
                        <p className="mb-1"><strong>Product:</strong> {activeLicense.product}</p>
                        <p className="mb-1"><strong>Status:</strong> {renderStatusBadge(activeLicense.status)}</p>
                      </div>
                      <div className="col-md-6">
                        <p className="mb-1">
                          <strong>License Key:</strong> 
                          <span className="ms-2 user-select-all font-monospace">
                            {formatLicenseKey(activeLicense.key)}
                          </span>
                        </p>
                        <p className="mb-1">
                          <strong>Expires:</strong> {
                            activeLicense.expiresAt 
                              ? new Date(activeLicense.expiresAt).toLocaleDateString() 
                              : "Never (Lifetime)"
                          }
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={deactivateLicense}
                        disabled={loading}
                      >
                        Deactivate License
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h6>License Benefits</h6>
                    <ul className="list-group mt-2">
                      <li className="list-group-item d-flex align-items-center">
                        <div className="text-success me-2">✓</div>
                        <div>Premium Support</div>
                      </li>
                      <li className="list-group-item d-flex align-items-center">
                        <div className="text-success me-2">✓</div>
                        <div>All Pro Features</div>
                      </li>
                      <li className="list-group-item d-flex align-items-center">
                        <div className="text-success me-2">✓</div>
                        <div>Regular Updates</div>
                      </li>
                      {activeLicense.product === "FlipBundle Enterprise" && (
                        <li className="list-group-item d-flex align-items-center">
                          <div className="text-success me-2">✓</div>
                          <div>Enterprise Features</div>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="alert alert-warning">
                    <p className="mb-0">
                      You don't have an active license key. Enter your license key below to activate premium features.
                    </p>
                  </div>
                  
                  <form onSubmit={validateLicenseKey} className="mt-4">
                    <div className="form-group mb-3">
                      <label htmlFor="licenseKey" className="form-label">
                        License Key
                      </label>
                      <input
                        type="text"
                        className={`form-control form-control-lg font-monospace ${keyError ? 'is-invalid' : ''}`}
                        id="licenseKey"
                        placeholder="FB-XXXX-XXXX-XXXX-XXXX"
                        value={licenseKey}
                        onChange={handleKeyChange}
                        maxLength="22" // FB prefix + 16 chars + 4 dashes
                      />
                      {keyError && (
                        <div className="invalid-feedback">
                          {keyError}
                        </div>
                      )}
                      <small className="form-text text-muted">
                        Enter your license key in the format: FB-XXXX-XXXX-XXXX-XXXX
                      </small>
                    </div>
                    
                    <div className="d-grid mt-4">
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-lg" 
                        disabled={validating || !user?.email}
                      >
                        {validating ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Validating...
                          </>
                        ) : "Activate License"}
                      </button>
                    </div>
                  </form>
                  
                  <hr className="my-4" />
                  
                  <div className="text-center">
                    <h6>Don't have a license key?</h6>
                    <p className="text-muted mb-3">
                      Purchase a license to unlock premium features and get priority support.
                    </p>
                    <a href="/pricing" className="btn btn-outline-primary">
                      View Pricing Plans
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Additional Information Card */}
          <div className="card shadow-sm border-0 mt-4">
            <div className="card-body">
              <h6 className="card-title">Frequently Asked Questions</h6>
              
              <div className="accordion mt-3" id="faqAccordion">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                    <button 
                      className="accordion-button collapsed" 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target="#collapseOne" 
                      aria-expanded="false" 
                      aria-controls="collapseOne"
                    >
                      How do I get a license key?
                    </button>
                  </h2>
                  <div 
                    id="collapseOne" 
                    className="accordion-collapse collapse" 
                    aria-labelledby="headingOne" 
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">
                      You can purchase a license key from our pricing page. After purchase, the license key will be sent to your email.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingTwo">
                    <button 
                      className="accordion-button collapsed" 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target="#collapseTwo" 
                      aria-expanded="false" 
                      aria-controls="collapseTwo"
                    >
                      Can I use my license key on multiple devices?
                    </button>
                  </h2>
                  <div 
                    id="collapseTwo" 
                    className="accordion-collapse collapse" 
                    aria-labelledby="headingTwo" 
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">
                      Basic licenses can be used on one device only. Pro and Enterprise licenses can be used on multiple devices depending on your plan.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingThree">
                    <button 
                      className="accordion-button collapsed" 
                      type="button" 
                      data-bs-toggle="collapse" 
                      data-bs-target="#collapseThree" 
                      aria-expanded="false" 
                      aria-controls="collapseThree"
                    >
                      What happens when my license expires?
                    </button>
                  </h2>
                  <div 
                    id="collapseThree" 
                    className="accordion-collapse collapse" 
                    aria-labelledby="headingThree" 
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">
                      When your license expires, you'll lose access to premium features. You can renew your license at any time to regain access to all features.
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-center mt-4">
                <p className="text-muted mb-0">
                  Need help with your license? <a href="/contact">Contact our support team</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLicenseKey;