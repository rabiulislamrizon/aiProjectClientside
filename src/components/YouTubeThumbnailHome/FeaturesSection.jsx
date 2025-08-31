import React, { useState, useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import auth from "../../firebase.init";

const FeaturesSection = () => {
  const [user, loading, error] = useAuthState(auth);
  const [features, setFeatures] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  // Fetch features data from API
  useEffect(() => {
    const fetchFeaturesData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/features-section"
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success) {
          setFeatures(result.data);
        } else {
          setApiError(result.message || "Failed to fetch features data");
        }
      } catch (err) {
        console.error("Error fetching features data:", err);
        setApiError("Network error or server not responding");
      } finally {
        setIsLoading(false);
      }
    };
    fetchFeaturesData();
  }, []);

  // Loading state
  if (isLoading) {
    return <div className="text-center py-5"></div>;
  }

  // Error state
  if (apiError) {
    return (
      <div className="alert alert-danger text-center py-5" role="alert">
        <h4>Error Loading Features</h4>
        <p>{apiError}</p>
        <button
          className="btn btn-outline-danger"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  // Filter active features only
  const activeFeatures = features.filter((feature) => feature.isActive);

  // If no active features data, don't render anything
  if (!activeFeatures || activeFeatures.length === 0) {
    return null;
  }

  return (
    <>
      <div className="features-section-2 pt-100 pb-70">
        <div className="container">
          <div className="row">
            {activeFeatures.map((feature, index) => (
              <div
                key={feature._id || index}
                className="col-xl-3 col-lg-6 col-sm-6"
              >
                <div
                  className="feature-box"
                  data-aos="fade-up"
                  data-aos-delay={100 * (index + 1)}
                >
                  <span>{feature.category || "AI Features"}</span>
                  <div className="icon">
                    {feature.icon ? (
                      // Check if icon is a URL or a class
                      feature.icon.startsWith("http") ? (
                        <img
                          src={feature.icon}
                          alt={feature.title}
                          className="feature-image"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.style.display = "none";
                            e.target.parentNode.innerHTML =
                              '<div class="feature-placeholder"><i className="fi fi-tr-image-slash"></i></div>';
                          }}
                        />
                      ) : (
                        <div className="feature-icon">
                          <i className={feature.icon}></i>
                        </div>
                      )
                    ) : (
                      <div className="feature-placeholder">
                        <i className="fi fi-tr-image-slash" />
                      </div>
                    )}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .feature-image {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: 50%;
        }

        .feature-icon {
          width: 90px;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          color: #555;
        }

        .feature-placeholder {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f0f0f0;
          border-radius: 50%;
          color: #888;
        }

        .feature-placeholder i {
          font-size: 24px;
        }
      `}</style>
    </>
  );
};

export default FeaturesSection;
