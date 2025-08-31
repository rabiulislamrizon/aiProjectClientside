import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const SelectPackage = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [billingType, setBillingType] = useState("month"); // 'month' or 'year'
  const [error, setError] = useState(null);

  // Fetch all packages on component mount
  useEffect(() => {
    fetchPackages();
  }, []);

  // Function to fetch packages from the API
  const fetchPackages = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/packages");
      if (!response.ok) {
        throw new Error("Failed to fetch packages");
      }
      const data = await response.json();
      setPackages(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching packages:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get package features
  const getPackageFeatures = (pkg) => {
    const features = [];
    if (pkg.pointOne) features.push(pkg.pointOne);
    if (pkg.pointTwo) features.push(pkg.pointTwo);
    if (pkg.pointThree) features.push(pkg.pointThree);
    if (pkg.pointFour) features.push(pkg.pointFour);
    if (pkg.pointFive) features.push(pkg.pointFive);
    if (pkg.pointSix) features.push(pkg.pointSix);
    if (pkg.pointSeven) features.push(pkg.pointSeven);
    if (pkg.pointEight) features.push(pkg.pointEight);
    if (pkg.pointNine) features.push(pkg.pointNine);
    if (pkg.pointTen) features.push(pkg.pointTen);
    return features;
  };

  return (
    <>
      <div className="pricing-section ptb-100">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-12 col-lg-12">
              <div className="pricing-content text-center">
                <h2>Flexible Pricing Plans That Your Needs</h2>
                <p>
                  Choose the plan that best fits your needs.
                </p>

                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : error ? (
                  <div className="alert alert-danger text-center" role="alert">
                    {error}
                  </div>
                ) : (
                  <div className="pricing-table">
                    <div className="row">
                      {packages.map((pkg, index) => (
                        <div
                          className="col-lg-4 col-sm-4"
                          key={pkg._id || index}
                        >
                          <div
                            className={`pricing-box ${
                              index === 1 ? "active" : ""
                            }`}
                            data-aos="fade-zoom-in"
                            data-aos-delay={index === 0 ? "100" : "200"}
                          >
                            {index === 1 && <span>Most Popular</span>}
                            <h3>{pkg.packageName}</h3>
                            <p>See Package Details</p>
                            <div className="price-number">
                              <h3>${pkg.price} USD</h3>
                            </div>
                            <div className="price-fetures">
                              <ul>
                                {getPackageFeatures(pkg).map((feature, idx) => (
                                  <li key={idx}>{feature}</li>
                                ))}
                              </ul>
                            </div>
                            <Link
                              to={`/buy/${pkg._id}`}
                              className="default-btn"
                            >
                              <span>Get Started</span>
                              <i className="bx bx-chevron-right"></i>
                            </Link>
                          </div>
                        </div>
                      ))}
                      {packages.length === 0 && (
                        <div className="col-12 text-center py-5">
                          <p>
                            No packages available. Please add packages to
                            display.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SelectPackage;
