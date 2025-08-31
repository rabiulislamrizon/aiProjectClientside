import React, { useState, useEffect } from "react";
import axios from "axios";

const CTASection = () => {
  const [ctaData, setCtaData] = useState({
    tagline: "14 Day's Free Trail",
    title: "Be part of the future of AIMug Let's <br />Create Something",
    description:
      "Choose a topic &amp; create something better than before, get started from today. <br />No Credit Card Required",
    buttonText: "Get Started Free",
    buttonLink: "contact.html",
    shapes: {
      shape1: true,
      shape3: "images/shapes/free-trail-shape-3.png",
      start1: "images/shapes/free-trail-start-1.png",
      start2: "images/shapes/free-trail-start-2.png",
      start3: "images/shapes/free-trail-start-3.png",
      start4: "images/shapes/free-trail-start-4.png",
    },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCTAData = async () => {
      try {
        const response = await axios.get(
          "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/cta-section"
        );
        if (response.data.success && response.data.data) {
          setCtaData(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching CTA section data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCTAData();
  }, []);

  if (loading) {
    return <div></div>;
  }

  return (
    <>
      <section className="free-trail">
        <div className="container">
          <div className="free-trail__wrap">
            {ctaData.shapes?.shape3 && (
              <div
                className="free-trail__shape-3"
                style={{ backgroundImage: `url(${ctaData.shapes.shape3})` }}
              />
            )}
            {ctaData.shapes?.shape1 && (
              <div className="free-trail__shape-1 float-bob-x" />
            )}
            {ctaData.shapes?.start1 && (
              <div className="free-trail__start-1 zoominout">
                <img src={ctaData.shapes.start1} alt="" />
              </div>
            )}
            {ctaData.shapes?.start2 && (
              <div className="free-trail__start-2 float-bob-y">
                <img src={ctaData.shapes.start2} alt="" />
              </div>
            )}
            {ctaData.shapes?.start3 && (
              <div className="free-trail__start-3 float-bob-x">
                <img src={ctaData.shapes.start3} alt="" />
              </div>
            )}
            {ctaData.shapes?.start4 && (
              <div className="free-trail__start-4 zoominout">
                <img src={ctaData.shapes.start4} alt="" />
              </div>
            )}
            <div className="free-trail__inner">
              <div className="section-title text-center">
                <div className="section-title__tagline-box">
                  <span className="section-title__tagline">
                    {ctaData.tagline}
                  </span>
                </div>
                <h2
                  className="section-title__title"
                  dangerouslySetInnerHTML={{ __html: ctaData.title }}
                />
              </div>
              <p
                className="free-trail__text"
                dangerouslySetInnerHTML={{ __html: ctaData.description }}
              />
              <div className="free-trail__btn-box">
                <a
                  href={ctaData.buttonLink}
                  className="thm-btn-two free-trail__btn"
                >
                  {ctaData.buttonText} <i className="icon-up-right-arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTASection;
