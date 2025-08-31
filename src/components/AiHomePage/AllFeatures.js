import React, { useState, useEffect } from "react";

const AllFeatures = () => {
  const [featuresData, setFeaturesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch features data
  const fetchFeaturesData = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features");

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success && result.data) {
        setFeaturesData(result.data);
      } else {
        setError(result.message || "Failed to fetch features data");
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching features data");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchFeaturesData();

    // Optional: Set up periodic refresh for live updates
    const intervalId = setInterval(fetchFeaturesData, 60000); // Refresh every minute

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  // Function to manually refresh data
  const handleRefresh = () => {
    fetchFeaturesData();
  };

  // Render loading state
  if (loading) {
    return (
      <section className="image-generator-tools">
        <div className="container">
          <div className="text-center">
            <p>Loading features...</p>
          </div>
        </div>
      </section>
    );
  }

  // Render error state
  if (error) {
    return (
      <section className="image-generator-tools">
        <div className="container">
          <div className="text-center">
            <p>Error: {error}</p>
            <button onClick={handleRefresh} className="btn btn-primary">
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Render empty state
  if (
    !featuresData ||
    !featuresData.features ||
    featuresData.features.length === 0
  ) {
    return (
      <section className="image-generator-tools">
        <div className="container">
          <div className="text-center">
            <p>No features available at the moment.</p>
            <button onClick={handleRefresh} className="btn btn-primary">
              Refresh
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Render features data
  return (
    <>
      <section className="image-generator-tools">
        <div className="container">
          <div className="image-generator-tools__inner">
            <h2 className="image-generator-tools__title">
              {featuresData.title}
            </h2>
            <div className="image-generator-tools__main-content">
              <div className="row">
                {featuresData.features
                  .sort((a, b) => a.order - b.order) // Sort features by order
                  .map((feature, index) => (
                    <div
                      key={feature.id}
                      className="col-xl-4 col-lg-4 wow fadeInUp animated"
                      data-wow-delay={`${(index + 1) * 100}ms`}
                      style={{
                        visibility: "visible",
                        animationDelay: `${(index + 1) * 100}ms`,
                        animationName: "fadeInUp",
                      }}
                    >
                      <div className="image-generator-tools__single">
                        <div className="image-generator-tools__icon">
                          <span className={feature.icon} />
                        </div>
                        <h3 className="image-generator-tools__title-2">
                          <a href={feature.link}>{feature.title}</a>
                        </h3>
                        <p className="image-generator-tools__text">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AllFeatures;
