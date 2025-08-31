import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Save, RefreshCw, Check } from 'lucide-react';

const SmtpConfigManager = () => {
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    smtpUser: '',
    smtpPass: '',
    myEmail: '',
    displayName: ''
  });

  useEffect(() => {
    // Fetch SMTP settings on component mount
    fetchSmtpSettings();
  }, []);

  const fetchSmtpSettings = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/smtp-config');
      if (response.ok) {
        const data = await response.json();
        // Parse the myEmail string to extract display name and email address
        let displayName = '';
        let email = data.myEmail || '';
        
        if (email.includes('<') && email.includes('>')) {
          const matches = email.match(/"?([^"<]*)"?\s*<([^>]*)>/);
          if (matches && matches.length >= 3) {
            displayName = matches[1].trim();
            email = matches[2].trim();
          }
        }

        setFormData({
          smtpUser: data.smtpUser || '',
          smtpPass: data.smtpPass || '',
          myEmail: email,
          displayName: displayName
        });
      } else {
        console.error('Failed to fetch SMTP configuration');
      }
    } catch (error) {
      console.error('Error fetching SMTP settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSaveSuccess(false);

    try {
      // Format myEmail with display name if provided
      const formattedEmail = formData.displayName 
        ? `"${formData.displayName}" <${formData.myEmail}>`
        : formData.myEmail;

      const dataToSend = {
        smtpUser: formData.smtpUser,
        smtpPass: formData.smtpPass,
        myEmail: formattedEmail
      };

      const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/smtp-config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.message || 'Failed to update SMTP configuration'}`);
      }
    } catch (error) {
      console.error('Error updating SMTP settings:', error);
      alert('Failed to save configuration. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow-sm border-0">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">SMTP Configuration</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* SMTP User */}
            <div className="mb-4">
              <label htmlFor="smtpUser" className="form-label fw-bold">
                SMTP Username
              </label>
              <input
                type="email"
                className="form-control"
                id="smtpUser"
                name="smtpUser"
                value={formData.smtpUser}
                onChange={handleChange}
                placeholder="example@gmail.com"
                required
              />
              <div className="form-text">Your Gmail or other SMTP provider email address</div>
            </div>

            {/* SMTP Password */}
            <div className="mb-4">
              <label htmlFor="smtpPass" className="form-label fw-bold">
                SMTP Password
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  id="smtpPass"
                  name="smtpPass"
                  value={formData.smtpPass}
                  onChange={handleChange}
                  placeholder="App password for Gmail"
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <div className="form-text">
                For Gmail, use an App Password. 
                <a 
                  href="https://support.google.com/accounts/answer/185833"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ms-1"
                >
                  Learn how
                </a>
              </div>
            </div>

            {/* Display Name */}
            <div className="mb-4">
              <label htmlFor="displayName" className="form-label fw-bold">
                Sender Display Name
              </label>
              <input
                type="text"
                className="form-control"
                id="displayName"
                name="displayName"
                value={formData.displayName}
                onChange={handleChange}
                placeholder="Your Organization Name"
              />
              <div className="form-text">The name that will appear in the sender field</div>
            </div>

            {/* My Email */}
            <div className="mb-4">
              <label htmlFor="myEmail" className="form-label fw-bold">
                Sender Email Address
              </label>
              <input
                type="email"
                className="form-control"
                id="myEmail"
                name="myEmail"
                value={formData.myEmail}
                onChange={handleChange}
                placeholder="no-reply@yourdomain.com"
                required
              />
              <div className="form-text">
                The email address that appears in the "From" field
              </div>
            </div>

            <div className="d-flex gap-3 mt-4">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <RefreshCw size={18} className="me-2 spinner" /> Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} className="me-2" /> Save Configuration
                  </>
                )}
              </button>
              
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={fetchSmtpSettings}
                disabled={loading}
              >
                <RefreshCw size={18} className="me-2" /> Reset
              </button>
              
              {saveSuccess && (
                <div className="alert alert-success d-flex align-items-center py-2 px-3 mb-0">
                  <Check size={18} className="me-2" /> Settings saved successfully!
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Add some custom styles */}
      <style jsx>{`
        .spinner {
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .card {
          border-radius: 10px;
          overflow: hidden;
        }
        
        .card-header {
          border-bottom: none;
        }
        
        .form-control:focus {
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
          border-color: #86b7fe;
        }
      `}</style>
    </div>
  );
};

export default SmtpConfigManager;