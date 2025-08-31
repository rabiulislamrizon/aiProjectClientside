import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PriceSection = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [billingType, setBillingType] = useState('month'); // 'month' or 'year'
    const [error, setError] = useState(null);

    // Fetch all packages on component mount
    useEffect(() => {
        fetchPackages();
    }, []);

    // Function to fetch packages from the API
    const fetchPackages = async () => {
        try {
            setLoading(true);
            const response = await fetch('/packages');
            if (!response.ok) {
                throw new Error('Failed to fetch packages');
            }
            const data = await response.json();
            setPackages(data);
            setError(null);
        } catch (err) {
            console.error('Error fetching packages:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Toggle between monthly and yearly billing
    const toggleBillingType = (type) => {
        setBillingType(type);
    };

    return (
        <>
            <section className="pricing-one">
                <div className="pricing-one__shape-1 zoom-fade-2" />
                <div className="pricing-one__shape-2 img-bounce" />
                <div className="container">
                    <div className="pricing-one__section-title text-center">
                        <h2 className="pricing-one__section-title__title">
                            Flexible Pricing Plans That Your Needs
                        </h2>
                    </div>

                    
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="mt-3">Loading packages...</p>
                        </div>
                    ) : error ? (
                        <div className="alert alert-danger text-center" role="alert">
                            {error}
                        </div>
                    ) : (
                        <div className="tabed-content mt-5">
                            <div id={billingType} style={{ display: 'block' }}>
                                <div className="row">
                                    {packages.map((pkg, index) => (
                                        <div className="col-xl-4 col-lg-4 animated fadeInLeft" key={pkg._id || index}>
                                            <div className="pricing-one__single">
                                                <div className="pricing-one__overly-color" />
                                                {index === 1 && <p className="pricing-one__popular">Popular</p>}
                                                <p className="pricing-one__tagline">{pkg.packageName}</p>
                                                <h3 className="pricing-one__price">${pkg.price}</h3>
                                                <div className="pricing-one__btn-box">
                                                    <Link to={`/buy/${pkg._id}`} className="thm-btn pricing-one__btn">
                                                       Buy
                                                    </Link>
                                                </div>
                                                
                                                <ul className="list-unstyled pricing-one__points">
                                                    {pkg.pointOne && (
                                                        <li>
                                                            <div className="circle-box" />
                                                            <div className="text">
                                                                <p>{pkg.pointOne}</p>
                                                            </div>
                                                        </li>
                                                    )}
                                                    {pkg.pointTwo && (
                                                        <li>
                                                            <div className="circle-box" />
                                                            <div className="text">
                                                                <p>{pkg.pointTwo}</p>
                                                            </div>
                                                        </li>
                                                    )}
                                                    {pkg.pointThree && (
                                                        <li>
                                                            <div className="circle-box" />
                                                            <div className="text">
                                                                <p>{pkg.pointThree}</p>
                                                            </div>
                                                        </li>
                                                    )}
                                                    {pkg.pointFour && (
                                                        <li>
                                                            <div className="circle-box" />
                                                            <div className="text">
                                                                <p>{pkg.pointFour}</p>
                                                            </div>
                                                        </li>
                                                    )}
                                                    {pkg.pointFive && (
                                                        <li>
                                                            <div className="circle-box" />
                                                            <div className="text">
                                                                <p>{pkg.pointFive}</p>
                                                            </div>
                                                        </li>
                                                    )}
                                                    {pkg.pointSix && (
                                                        <li>
                                                            <div className="circle-box" />
                                                            <div className="text">
                                                                <p>{pkg.pointSix}</p>
                                                            </div>
                                                        </li>
                                                    )}
                                                </ul>
                                            </div>
                                        </div>
                                    ))}

                                    {packages.length === 0 && (
                                        <div className="col-12 text-center py-5">
                                            <p>No packages available. Please add packages to display.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default PriceSection;