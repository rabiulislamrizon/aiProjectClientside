import React, { useState, useEffect } from "react";
const AboutSection = () => {
  const [aboutData, setAboutData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  // Fetch about data from API
  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/about-section");

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success) {
          setAboutData(result.data);
        } else {
          setApiError(result.message || "Failed to fetch about data");
        }
      } catch (err) {
        console.error("Error fetching about data:", err);
        setApiError("Network error or server not responding");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  // Loading state
  if (isLoading) {
    return (
      <div className="text-center py-5">
      
      </div>
    );
  }

  // Error state
  if (apiError) {
    return (
      <div className="alert alert-danger text-center py-5" role="alert">
        <h4>Error Loading About Section</h4>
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

  // If no about data or section is inactive, don't render anything
  if (!aboutData || !aboutData.isActive) {
    return null;
  }

  // Render a single about section
  const renderAboutSection = (section, reverseLayout = false) => {
    if (!section || !section.isActive) return null;

    return (
      <div className="about-section pb-100">
        <div className="container">
          <div
            className={`row align-items-center ${
              reverseLayout ? "flex-row-reverse" : ""
            }`}
          >
            {/* Image Column */}
            <div className="col-lg-6 col-md-6">
              <div
                className="img-wrapper"
                data-aos="fade-zoom-in"
                data-aos-delay={100}
              >
                <div className="img-box">
                  {section.images && section.images.length > 0 ? (
                    section.images.map((image, index) => (
                      <img
                        key={index}
                        className="image-box-item"
                        src={image.url}
                        alt={image.alt || `About image ${index + 1}`}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://placehold.co/600x400?text=Image+${
                            index + 1
                          }`;
                        }}
                      />
                    ))
                  ) : (
                    <>
                      <img
                        className="image-box-item"
                        src="https://placehold.co/600x400?text=About+Image+1"
                        alt="About placeholder"
                      />
                      <img
                        className="image-box-item"
                        src="https://placehold.co/600x400?text=About+Image+2"
                        alt="About placeholder"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="col-lg-6 col-md-6">
              <div
                className="about-content"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                <div className="sub-title-2">
                  <p>{section.subtitle || "What We Do"}</p>
                </div>
                <h2>
                  {section.title || "Create your own AI business easily."}
                </h2>
                <p>
                  {section.description ||
                    "AI systems can analyze data, recognize patterns, make decisions, and even adapt and improve over time."}
                </p>

                {section.features && section.features.length > 0 && (
                  <ul>
                    {section.features.map((feature, index) => (
                      <li key={index}>
                        <i className="bx bx-check" /> {feature.text}
                      </li>
                    ))}
                  </ul>
                )}

                {section.buttonText && (
                  <a className="default-btn" href={section.buttonLink || "#"}>
                    <span>{section.buttonText}</span>{" "}
                    <i className="bx bx-chevron-right" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* First Section - Original Layout (Image Left, Content Right) */}
      {renderAboutSection(aboutData.section1)}

      {/* Second Section - Reversed Layout (Content Left, Image Right) */}
      {renderAboutSection(aboutData.section2, true)}
    </>
  );
};

export default AboutSection;
