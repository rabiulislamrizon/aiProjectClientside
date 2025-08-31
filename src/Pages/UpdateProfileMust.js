
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
import auth from "../firebase.init";
import { Helmet } from "react-helmet";
import PulseLoader from "../components/Shared/Loading";
import CryptoJS from 'crypto-js';

const UpdateProfileMust = () => {
    const [user, loading] = useAuthState(auth);
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);
    const [countries, setCountries] = useState([]);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [selectedCountry, setSelectedCountry] = useState("Select Country");
    const defaultImageURL = "https://raw.githubusercontent.com/Shah-Limon/em-list/master/images-dash/profile.jpg";

    // Redirect to login if no user
    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
            return;
        }
    }, [user, loading, navigate]);

    useEffect(() => {
        if (user?.email) {
            fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/users?userEmail=${user.email}`)
                .then((res) => res.json())
                .then((encryptedInfo) => {
                    // Decrypt the data using CryptoJS
                    const bytes = CryptoJS.AES.decrypt(
                        encryptedInfo.data, 
                        process.env.REACT_APP_ENCRYPTION_KEY // Note: frontend env variable naming
                    );
                    const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
                    
                    // Now use the decrypted data
                    const matchedUser = decryptedData.find(item => item.UserEmail === user.email);
                    if (matchedUser) {
                        setUserData(matchedUser);
                        setSelectedCountry(matchedUser.country || "Select Country");
                    } else {
                        toast.error("User not found!");
                        navigate('/login');
                    }
                })
                .catch(error => {
                    console.error("Error fetching or decrypting user data:", error);
                    toast.error("Error loading user data");
                    navigate('/login');
                });
        }
    }, [user, navigate]);

    useEffect(() => {
        fetch("https://raw.githubusercontent.com/Shah-Limon/canva-related-new/main/country.json")
            .then((res) => res.json())
            .then((data) => {
                const sortedCountries = data.sort((a, b) => a.name.localeCompare(b.name));
                setCountries(sortedCountries);
            });
    }, []);

    const handleImageChange = (event) => {
        const selectedFile = event.target.files[0];
        if (!selectedFile) return;

        const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1 MB
        if (selectedFile.size > MAX_FILE_SIZE) {
            toast.error("File size exceeds 1 MB. Please upload a smaller image.");
            return;
        }

        setImageFile(selectedFile);
        const previewURL = URL.createObjectURL(selectedFile);
        setImagePreview(previewURL);
    };

    const handleSubmit = async (event, id) => {
        event.preventDefault();

        const userName = event.target.userName.value;
        const aboutMe = event.target.aboutMe.value;
        const address = event.target.address.value;
        const city = event.target.city.value;
        const country = event.target.country.value;
        let profileURL = defaultImageURL;

        if (imageFile) {
            try {
                const formData = new FormData();
                formData.append("image", imageFile);

                const response = await fetch("https://server.enjoywiki.com/image-server/upload", {
                    method: "POST",
                    body: formData,
                });

                const data = await response.json();
                if (data.file && data.file.url) {
                    profileURL = data.file.url;
                    toast.success("Image uploaded successfully!");
                }
            } catch (error) {
                console.error("Error uploading image:", error);
                toast.error("Failed to upload image.");
                return;
            }
        } else if (event.target.profileURL.value) {
            profileURL = event.target.profileURL.value;
        }

        const edit = {
            userName,
            profileURL,
            aboutMe,
            address,
            city,
            country,
        };

        const url = `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/update-user-profile/${id}`;
        fetch(url, {
            method: "PUT",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(edit),
        })
            .then((res) => res.json())
            .then((result) => {
                toast.success("Profile Updated Successfully!");

                // Update local storage to indicate profile is complete
                const userProfile = {
                    isComplete: true,
                    userName,
                    country,
                    aboutMe,
                    address,
                    city,
                    profileURL
                };
                localStorage.setItem('userProfile', JSON.stringify(userProfile));

                // Check if there's a pending product purchase
                const pendingProductId = localStorage.getItem('pendingProductPurchase');
                if (pendingProductId) {
                    navigate(`/buy/${pendingProductId}`);
                    localStorage.removeItem('pendingProductPurchase');
                } else {
                    navigate('/');
                }
            })
            .catch(error => {
                console.error('Error updating profile:', error);
                toast.error('Failed to update profile');
            });
    };

    if (loading || !userData) {
        return <div><PulseLoader type="pulse" color="#2563eb" size="md" /></div>;
    }

    return (
        <>
            <Helmet>
                <title>Update Your Profile | - Keep Your Information Updated</title>
                <meta name="description" content="Update your profile to keep your information current. Ensure your account details are accurate for a better shopping and selling experience." />
            </Helmet>

            <section
                className="w-breadcrumb-area"
                style={{
                    backgroundImage:
                    "url(assets/img/breadcrumb-bg.svg)"
                }}
            >
                <div className="container">
                    <div className="row">
                        <div className="col-auto">
                            <div className="position-relative z-2">
                                <h2 className="section-title-light mb-2">Update Profile</h2>
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb w-breadcrumb">
                                        <li className="breadcrumb-item">
                                            <a href="/">Home</a>
                                        </li>
                                        <li className="breadcrumb-item active" aria-current="page">
                                            update-profile
                                        </li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="dashboard-main min-vh-100">
                <div className="d-flex flex-column gap-4">
                    {/* Header */}
                    <div className="d-flex align-items-center justify-content-between">
                        <div>
                            <h3 className="text-24 fw-bold text-dark-300 mb-2 text-center">
                                Action Required: Update Your Profile
                            </h3>
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <div className="row justify-content-center">
                            <div className="col-xl-8">
                                <form key={userData._id} onSubmit={(e) => handleSubmit(e, userData._id)}>
                                    <div className="d-flex flex-column gap-4">
                                        {/* Basic Information */}
                                        <div className="profile-info-card">
                                            <div className="profile-info-header">
                                                <h4 className="text-18 fw-semibold text-dark-300">Basic Information</h4>
                                            </div>
                                            <div className="profile-info-body bg-white">
                                                <div className="row g-4">
                                                    <div className="col-md-6">
                                                        <div className="form-container">
                                                            <label className="form-label">
                                                                Name<span className="text-lime-300">*</span>
                                                            </label>
                                                            <input
                                                                type="text"
                                                                className="form-control shadow-none"
                                                                name="userName"
                                                                defaultValue={userData.userName}
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="form-container">
                                                            <label className="form-label">
                                                                Phone
                                                            </label>
                                                            <input
                                                                type="text"
                                                                className="form-control shadow-none"
                                                                name="phone"
                                                                defaultValue={userData.phone}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-12">
                                                        <div className="form-container">
                                                            <label className="form-label">Email</label>
                                                            <input
                                                                disabled
                                                                readOnly
                                                                type="email"
                                                                className="form-control shadow-none"
                                                                defaultValue={userData.UserEmail}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-12">
                                                        <div className="form-container">
                                                            <label className="form-label">
                                                                Address<span className="text-lime-300">*</span>
                                                            </label>
                                                            <input
                                                                type="text"
                                                                required
                                                                className="form-control shadow-none"
                                                                name="address"
                                                                defaultValue={userData.address}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="form-container">
                                                            <label className="form-label">
                                                                City<span className="text-lime-300">*</span>
                                                            </label>
                                                            <input
                                                                required
                                                                type="text"
                                                                className="form-control shadow-none"
                                                                name="city"
                                                                defaultValue={userData.city}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="form-container">
                                                            <label className="form-label">
                                                                Country<span className="text-lime-300">*</span>
                                                            </label>
                                                            <select
                                                                required
                                                                className="form-control shadow-none"
                                                                name="country"
                                                                value={selectedCountry}
                                                                onChange={(e) => setSelectedCountry(e.target.value)}
                                                            >
                                                                <option disabled>Select Country</option>
                                                                {countries.map((country) => (
                                                                    <option key={country.code} value={country.name}>
                                                                        {country.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <div className="col-12">
                                                        <div>
                                                            <label className="form-label">About Me</label>
                                                            <textarea
                                                                rows={5}
                                                                className="form-control shadow-none"
                                                                name="aboutMe"
                                                                defaultValue={userData.aboutMe}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Upload Profile Image */}
                                        <div className="profile-info-card">
                                            <div className="gig-info-header">
                                                <h4 className="text-18 fw-semibold text-dark-300">Upload Profile Image</h4>
                                            </div>
                                            <div className="gig-info-body bg-white">
                                                <p className="text-dark-200 mb-2">Profile Image</p>
                                                <div className="d-flex flex-wrap gap-3">
                                                    <div>
                                                        <label htmlFor="profile-img" className="border text-center gig-file-upload">
                                                            <img
                                                                id="view_img"
                                                                className="gig-img-icon"
                                                                width={80}
                                                                height={80}
                                                                src={imagePreview || userData.profileURL || defaultImageURL}
                                                                alt="Profile"
                                                            />
                                                            <p className="text-dark-200">Choose File</p>
                                                            <input
                                                                className="d-none"
                                                                type="file"
                                                                name="image"
                                                                id="profile-img"
                                                                onChange={handleImageChange}
                                                                accept="image/*"
                                                            />
                                                            <input
                                                                type="hidden"
                                                                name="profileURL"
                                                                defaultValue={userData.profileURL || defaultImageURL}
                                                            />
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <div className="d-flex align-items-center gap-3">
                                            <button type="submit" className="w-btn-secondary-lg">
                                                Save Now
                                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={10} viewBox="0 0 14 10" fill="none">
                                                  s  <path d="M9 9L13 5M13 5L9 1M13 5L1 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default UpdateProfileMust;