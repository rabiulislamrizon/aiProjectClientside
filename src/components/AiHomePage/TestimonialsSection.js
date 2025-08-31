import React, { useState, useEffect } from "react";
import axios from "axios";

const TestimonialsSection = () => {
  const [sectionData, setSectionData] = useState({
    header: {
      prefix: ".",
      rating: "",
      reviewCount: "",
    },
    testimonials: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  const fetchTestimonialsData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/testimonials-section");

      if (response.data.success) {
        setSectionData(response.data.data);
      } else {
        setError("Failed to fetch testimonials data");
      }
    } catch (err) {
      console.error("Error fetching testimonials:", err);
      setError("Failed to load testimonials. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Initial data fetch and set up live updates
  useEffect(() => {
    fetchTestimonialsData();

    // Set up interval for live updates (every 30 seconds)
    const intervalId = setInterval(fetchTestimonialsData, 30000);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  if (loading) {
    return (
      <section className="testimonial-two">
        <div className="container">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="testimonial-two">
        <div className="container">
          <div className="alert alert-danger text-center" role="alert">
            {error}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="testimonial-two">
        <div className="container">
          <h3 className="testimonial-two__sec-title">
            <span>{sectionData.header.prefix}</span> Received{" "}
            <i className="icon-star" /> {sectionData.header.rating} Stars in{" "}
            <br />
            Over {sectionData.header.reviewCount} Reviews.
          </h3>
          <div className="row">
            {sectionData.testimonials.map((testimonial, index) => (
              <div
                key={testimonial._id || index}
                className="col-xl-3 wow fadeInUp animated"
                data-wow-delay={`${100 * (index + 1)}ms`}
                style={{
                  visibility: "visible",
                  animationDelay: `${100 * (index + 1)}ms`,
                  animationName: "fadeInUp",
                }}
              >
                <div className="testimonial-one__single">
                  <div className="testimonial-one__client-info">
                    <div className="testimonial-one__client-img">
                      <img
                        src={testimonial.clientImage}
                        alt={testimonial.clientName}
                      />
                    </div>
                    <div className="testimonial-one__name-box">
                      <h3 className="testimonial-one__name">
                        {testimonial.clientName}
                      </h3>
                      <p className="testimonial-one__sub-title">
                        {testimonial.clientTitle}
                      </p>
                    </div>
                  </div>
                  <h3 className="testimonial-one__title">
                    {testimonial.testimonialTitle}
                  </h3>
                  <p className="testimonial-one__text">
                    {testimonial.testimonialText}
                  </p>
                  <div className="testimonial-one__icon-and-ratting">
                    <div className="testimonial-one__icon">
                      <img src={testimonial.iconImage} alt="Icon" />
                    </div>
                    <div className="testimonial-one__ratting">
                      <p>
                        {testimonial.rating}
                        <span className="icon-star" />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TestimonialsSection;
