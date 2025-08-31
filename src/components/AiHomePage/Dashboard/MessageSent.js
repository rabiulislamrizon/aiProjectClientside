import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Mail, AlertCircle, MessageSquare, Clock } from 'lucide-react';
import auth from '../../../firebase.init';
import { useAuthState } from 'react-firebase-hooks/auth';

const MessageSent = ({ lead }) => {
    const [user] = useAuthState(auth);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [smtpSettings, setSmtpSettings] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [messageName, setMessageName] = useState('');
    const [subject, setSubject] = useState('');
    const [messageText, setMessageText] = useState('');
    const [sentMessages, setSentMessages] = useState([]);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);
    const [expandedMessageId, setExpandedMessageId] = useState(null);

    // Fetch SMTP when the component mounts or user changes
    useEffect(() => {
        const fetchSmtpSettings = async () => {
            if (user && user.email) {
                try {
                    setIsLoading(true);
                    setError(null);
                    const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/smtp-list?email=${user.email}`);
                    const data = await response.json();
                    if (data && data.length > 0) {
                        setSmtpSettings(data[0]);
                    } else {
                        setSmtpSettings(null);
                    }
                } catch (err) {
                    console.error('Error fetching SMTP settings:', err);
                    setError('Failed to load SMTP settings');
                    setSmtpSettings(null);
                } finally {
                    setIsLoading(false);
                }
            }
        };
        if (user && user.email) {
            fetchSmtpSettings();
        }
    }, [user]);

    // Fetch sent messages for this recipient
    const fetchSentMessages = async () => {
        if (user?.email && lead?.personEmail) {
            try {
                setIsLoadingMessages(true);
                const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/sent-emails?recipientEmail=${lead.personEmail}&userEmail=${user.email}`);
                const data = await response.json();
                setSentMessages(data);
            } catch (err) {
                console.error('Error fetching sent messages:', err);
            } finally {
                setIsLoadingMessages(false);
            }
        }
    };

    // Fetch messages when modal opens
    useEffect(() => {
        if (isModalOpen) {
            fetchSentMessages();
        }
    }, [isModalOpen, user?.email, lead?.personEmail]);

    const openModal = () => {
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
        setError(null);
        setSuccess(null);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        document.body.style.overflow = 'auto';
        setMessageName('');
        setSubject('');
        setMessageText('');
        setError(null);
        setSuccess(null);
        setExpandedMessageId(null);
    };

    const handleModalClick = (e) => e.stopPropagation();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!smtpSettings) {
            setError('SMTP settings not configured. Please set up your email configuration first.');
            return;
        }

        // Format message with proper line breaks for better readability
        const formattedMessage = messageText.replace(/\n/g, '<br>');

        try {
            setIsLoading(true);
            setError(null);

            const emailData = {
                userEmail: user.email,
                to: lead.personEmail,
                subject: subject,
                text: messageText,
                messageName: messageName,
            };

            const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(emailData),
            });

            const result = await response.json();

            if (response.ok) {
                setSuccess('Email sent successfully!');
                // Refresh messages list after sending
                fetchSentMessages();
                // Reset form fields but don't close modal
                setMessageName('');
                setSubject('');
                setMessageText('');
            } else {
                setError(result.error || 'Failed to send email');
            }
        } catch (err) {
            console.error('Error sending email:', err);
            setError('Failed to send email. Please check your SMTP settings, especially TLS configuration.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isModalOpen) closeModal();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isModalOpen]);

    // Function to verify and display SMTP configuration status
    const getSmtpStatusMessage = () => {
        if (!smtpSettings) {
            return {
                type: 'warning',
                message: 'SMTP settings not configured. Please set up your email configuration first.'
            };
        }

        // Check for Gmail SMTP with TLS disabled (common issue)
        if (smtpSettings.smtpHost === 'smtp.gmail.com' && smtpSettings.tls === false) {
            return {
                type: 'warning',
                message: 'Gmail SMTP requires TLS to be enabled. Please update your SMTP settings.'
            };
        }

        return {
            type: 'success',
            message: 'SMTP settings configured properly.'
        };
    };

    // Format date string to more readable format
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString();
    };

    // Toggle message expansion
    const toggleMessageExpansion = (messageId) => {
        if (expandedMessageId === messageId) {
            setExpandedMessageId(null);
        } else {
            setExpandedMessageId(messageId);
        }
    };

    const smtpStatus = getSmtpStatusMessage();

    const ModalContent = () => (
        <>
            {/* Backdrop */}
            <div
                className="modal-backdrop"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 1000,
                }}
                onClick={closeModal}
            />
            {/* Modal Content */}
            <div
                className="modal-content-container"
                style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1001,
                    maxWidth: '900px',
                    width: '90%',
                    maxHeight: '90vh',
                    overflow: 'auto',
                }}
            >
                <div
                    className="modal-content bg-white rounded-4 shadow-lg border-0"
                    onClick={handleModalClick}
                >
                    <div className="modal-header border-0 px-4 pt-4 d-flex justify-content-between align-items-center">
                        <h4 className="modal-title fw-bold mb-0">Send Message to {lead.personName}</h4>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={closeModal}
                            aria-label="Close"
                        ></button>
                    </div>

                    <div className="modal-body p-4">
                        {smtpStatus.type !== 'success' && (
                            <div className={`alert alert-${smtpStatus.type} d-flex align-items-center mb-4`} role="alert">
                                <AlertCircle size={20} className="me-2" />
                                <div>
                                    {smtpStatus.message}
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                                <AlertCircle size={20} className="me-2" />
                                <div>{error}</div>
                            </div>
                        )}

                        {success && (
                            <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
                                <div>{success}</div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group ">
                                <label htmlFor="messageName" className="form-label text-muted">Message Name:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="messageName"
                                    placeholder="Enter message name"
                                    value={messageName}
                                    onChange={(e) => setMessageName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="recipientName" className="form-label text-muted">To:</label>
                                <input
                                    type="text"
                                    disabled
                                    className="form-control"
                                    id="recipientName"
                                    value={lead.personName || ""}
                                    readOnly
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="recipientEmail" className="form-label text-muted">Email:</label>
                                <input
                                    type="email"
                                    disabled
                                    className="form-control"
                                    id="recipientEmail"
                                    value={lead.personEmail || ""}
                                    readOnly
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="subject" className="form-label text-muted">Subject:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="subject"
                                    placeholder="Enter subject"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label htmlFor="messageText" className="form-label text-muted">Message:</label>
                                <textarea
                                    className="form-control"
                                    id="messageText"
                                    rows="5"
                                    placeholder="Write your message..."
                                    value={messageText}
                                    onChange={(e) => setMessageText(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div>
                                    {smtpSettings && (
                                        <small className="text-muted">
                                            Using SMTP: {smtpSettings.smtpHost}:{smtpSettings.smtpPort}
                                        </small>
                                    )}
                                </div>
                                <div>
                                    <button type="button" className="btn btn-secondary me-2" onClick={closeModal}>
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary px-4"
                                        disabled={isLoading || smtpStatus.type !== 'success'}
                                    >
                                        {isLoading ? 'Sending...' : 'Send Message'}
                                    </button>
                                </div>
                            </div>
                        </form>

                        {/* Sent Messages Section */}
                        <div className="mt-4">
                            <h5 className="mb-3 border-bottom pb-2 d-flex align-items-center">
                                <MessageSquare size={18} className="me-2" />
                                Previous Messages
                            </h5>

                            {isLoadingMessages ? (
                                <div className="text-center py-3">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                            ) : sentMessages.length > 0 ? (
                                <div className="accordion" id="messagesAccordion">
                                    {sentMessages.map((message, index) => (
                                        <div key={message._id} className="accordion-item">
                                            <h2 className="accordion-header">
                                                <button
                                                    className={`accordion-button ${index === 0 ? '' : 'collapsed'}`}
                                                    type="button"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target={`#collapse${message._id}`}
                                                    aria-expanded={index === 0 ? 'true' : 'false'}
                                                    aria-controls={`collapse${message._id}`}
                                                >
                                                    <div className="d-flex justify-content-between w-100">
                                                        <span className="text-primary">{message.messageName || 'Untitled'}</span>
                                                        <span className="text-muted small d-flex align-items-center">
                                                            <Clock size={14} className="me-1" />
                                                            {formatDate(message.timestamp)}
                                                        </span>
                                                    </div>
                                                </button>
                                            </h2>
                                            <div
                                                id={`collapse${message._id}`}
                                                className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                                                data-bs-parent="#messagesAccordion"
                                            >
                                                <div className="accordion-body">
                                                    <h6 className="card-subtitle mb-2 text-body-secondary">
                                                        Subject: {message.subject}
                                                    </h6>
                                                    <div className="card-text mt-3 p-3 bg-light rounded border">
                                                        {message.message.split('\n').map((line, i) => (
                                                            <React.Fragment key={i}>
                                                                {line}
                                                                {i < message.message.split('\n').length - 1 && <br />}
                                                            </React.Fragment>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-3 text-muted">
                                    <p>No messages have been sent to this recipient yet.</p>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </>
    );

    return (
        <>
            <button
                className="career-page__btn thm-btn"
                onClick={openModal}
            >
                <Mail size={18} />
            </button>

            {isModalOpen && ReactDOM.createPortal(
                <ModalContent />,
                document.body
            )}
        </>
    );
};

export default MessageSent;