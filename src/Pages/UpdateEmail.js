import React, { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { EmailAuthProvider, reauthenticateWithCredential, updateEmail, sendEmailVerification } from 'firebase/auth';
import auth from '../firebase.init';
import toast from 'react-hot-toast';

const UpdateEmail = () => {
    const [user] = useAuthState(auth);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEmailUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Email validation
        if (!/\S+@\S+\.\S+/.test(newEmail)) {
            toast.error('Please enter a valid email address.');
            setLoading(false);
            return;
        }

        try {
            // Create credentials with current password
            const credential = EmailAuthProvider.credential(
                user.email,
                currentPassword
            );

            // Re-authenticate user
            await reauthenticateWithCredential(user, credential);

            // Send email verification to the new email address
            await sendEmailVerification(user, { url: window.location.href });

            // Inform the user to check their email for verification
            toast.success('Please verify your new email address. A verification email has been sent.');

            // Wait for the user to verify the email before updating
            await new Promise((resolve) => {
                const unsubscribe = auth.onIdTokenChanged((currentUser) => {
                    if (currentUser.emailVerified) {
                        unsubscribe();
                        resolve();
                    }
                });
            });

            // Update email
            await updateEmail(user, newEmail);
            await updateUserEmailInDatabase(user.uid, newEmail);

            // Set states after updating email
            setCurrentPassword('');
            setNewEmail('');

            toast.success('Email updated successfully!');

        } catch (error) {
            console.error('Error updating email:', error);
            switch (error.code) {
                case 'auth/invalid-login-credentials':
                    toast.error('Incorrect password. Please try again.');
                    break;
                case 'auth/requires-recent-login':
                    toast.error('Please log in again and retry.');
                    // Redirect to login page or prompt for re-login
                    break;
                case 'auth/email-already-in-use':
                    toast.error('This email is already registered.');
                    break;
                case 'auth/too-many-requests':
                    toast.error('Too many requests. Please try again later.');
                    break;
                case 'auth/operation-not-allowed':
                    toast.error('Please verify the new email before changing it.');
                    break;
                default:
                    toast.error('Failed to update email. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    // Function to update email in your backend database
    const updateUserEmailInDatabase = async (userId, newEmail) => {
        try {
            const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/update-user-email/${userId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ newEmail }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to update email in database');
            }

            return data;

        } catch (error) {
            console.error('Error updating email in database:', error);
            throw error;
        }
    };

    return (
        <div className="profile-info-card">
            <div className="profile-info-header">
                <h4 className="text-18 fw-semibold text-dark-300">Update Email Address</h4>
            </div>
            <div className="profile-info-body bg-white">
                <form onSubmit={handleEmailUpdate}>
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="form-container">
                                <label className="form-label">Current Email</label>
                                <input
                                    type="email"
                                    className="form-control shadow-none"
                                    value={user?.email}
                                    disabled
                                />
                            </div>
                        </div>

                        <div className="col-12">
                            <div className="form-container">
                                <label className="form-label">
                                    New Email<span className="text-lime-300">*</span>
                                </label>
                                <input
                                    type="email"
                                    className="form-control shadow-none"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="col-12">
                            <div className="form-container">
                                <label className="form-label">
                                    Current Password<span className="text-lime-300">*</span>
                                </label>
                                <input
                                    type="password"
                                    className="form-control shadow-none"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="col-12">
                            <button
                                type="submit"
                                className="w-btn-secondary-lg"
                                disabled={loading}
                            >
                                {loading ? 'Updating...' : 'Update Email'}
                                {!loading && (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={14}
                                        height={10}
                                        viewBox="0 0 14 10"
                                        fill="none"
                                    >
                                        <path
                                            d="M9 9L13 5M13 5L9 1M13 5L1 5"
                                            stroke="white"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateEmail;