import React, { useState, useEffect } from "react";
import axios from "axios";

const SolutionsSection = () => {
  const [solutionsData, setSolutionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/solutions-section");
        
        if (response.data.success && response.data.data && response.data.data.sections) {
          setSolutionsData(response.data.data.sections);
        } else {
          setError("No data available");
        }
      } catch (err) {
        console.error("Error fetching solutions data:", err);
        setError("Failed to load content. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // Optional: Set up interval for live updates (every 5 minutes)
    const intervalId = setInterval(fetchData, 300000);
    
    return () => clearInterval(intervalId);
  }, []);

  // Render loading state
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="alert alert-danger text-center" role="alert">
        {error}
      </div>
    );
  }

  // Render empty state
  if (solutionsData.length === 0) {
    return (
      <div className="alert alert-info text-center" role="alert">
        No solutions content available at the moment.
      </div>
    );
  }

  return (
    <>
      {solutionsData.map((section, index) => (
        <section key={section.id || index} className="art-and-image-tool">
          <div className="container">
            <div className="row">
              {/* Image Column */}
              <div 
                className={`col-xl-6 col-lg-6 ${
                  section.layout === "image-right" ? "order-lg-2 order-1" : ""
                }`}
              >
                <div className="art-and-image-tool__left">
                  <div className="art-and-image-tool__img img-bounce">
                    <img 
                      src={section.imageUrl} 
                      alt={section.imageAlt || "Solution illustration"} 
                    />
                  </div>
                </div>
              </div>
              
              {/* Text Column */}
              <div 
                className={`col-xl-6 col-lg-6 ${
                  section.layout === "image-right" ? "order-lg-1 order-2" : ""
                }`}
              >
                <div className="art-and-image-tool__right">
                  <div className="art-and-image-tool__right-content">
                    <h3 
                      className="art-and-image-tool__title"
                      dangerouslySetInnerHTML={{ __html: section.title }}
                    />
                    <p className="art-and-image-tool__text">
                      {section.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default SolutionsSection;