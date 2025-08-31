import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import toast from "react-hot-toast";

const CollaborationSection = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/collaboration-section"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const result = await response.json();
        if (!result.success || !result.data) {
          throw new Error("Invalid data format received from API");
        }
        setData(result.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching collaboration data:", err);
        setError(err.message || "Failed to load collaboration data");

        // Set fallback data if API fails
        setData({
          title:
            "Featured art and Creations from <span>GenArt</span> Community",
          items: [],
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Optional: Set up interval for live updates
    const intervalId = setInterval(fetchData, 60000); // Refresh every minute

    return () => clearInterval(intervalId);
  }, []);

  // Handle copy prompt functionality
  const handleCopyPrompt = (prompt) => {
    navigator.clipboard
      .writeText(prompt)
      .then(() => {
        toast.success("Prompt copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy prompt:", err);
        toast.error("Failed to copy prompt. Please try again.");
      });
  };

  if (loading) {
    return (
      <section className="case-two">
        <div className="case-two__shape-1" />
        <div className="case-two__wrap">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading collaboration content...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="case-two">
        <div className="case-two__shape-1" />
        <div className="case-two__wrap">
          <div className="alert alert-danger text-center" role="alert">
            <h4 className="alert-heading">Error Loading Content</h4>
            <p>{error}</p>
            <hr />
            <p className="mb-0">Please try again later or contact support.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="case-two">
        <div className="case-two__shape-1" />
        <div className="case-two__wrap">
          <h3
            className="case-two__title"
            dangerouslySetInnerHTML={{
              __html:
                data.title ||
                "Featured art and Creations from <span>GenArt</span> Community",
            }}
          />

          {data.items && data.items.length > 0 ? (
            <div className="case-two__carosuel">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={24}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
                navigation={{
                  nextEl: ".owl-next",
                  prevEl: ".owl-prev",
                }}
                pagination={{
                  el: ".owl-dots",
                  clickable: true,
                }}
                className="owl-carousel owl-theme thm-owl__carousel"
              >
                {data.items.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="case-two__single">
                      <div className="case-two__img">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          onError={(e) => {
                            e.target.src =
                              "https://placehold.co/400x300?text=Image+Not+Available";
                          }}
                        />
                        <div className="case-two__content">
                          <div className="case-two__user-box">
                            <div className="case-two__user">
                              <div className="case-two__user-img">
                                <img
                                  src={item.user?.imageUrl}
                                  alt={item.user?.name}
                                  onError={(e) => {
                                    e.target.src =
                                      "https://placehold.co/50x50?text=User";
                                  }}
                                />
                              </div>
                              <h5 className="case-two__user-name">
                                {item.user?.name}
                              </h5>
                            </div>
                            <p className="case-two__post-hour">
                              {item.postTime}
                            </p>
                          </div>
                          <p className="case-two__text">{item.description}</p>
                          <div className="case-two__btn-box">
                            <button
                              className="case-two__btn"
                              onClick={() => handleCopyPrompt(item.prompt)}
                            >
                              <img
                                src="/images/icons/icon-copy.png"
                                alt="icon-copy"
                                onError={(e) => {
                                  e.target.src =
                                    "https://placehold.co/16x16?text=📋";
                                }}
                              />
                              Copy Prompt
                            </button>
                          </div>
                        </div>
                        <div className="case-two__icon">
                          <span className="icon-like" />
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          ) : (
            <div className="alert alert-info text-center">
              <h4>No Collaboration Content Available</h4>
              <p>
                Check back later for new featured artworks from the GenArt
                community.
              </p>
            </div>
          )}

          <div className="case-two__btn-two-box">
            <a href="about.html" className="thm-btn-three case-two__btn-two">
              <span className="icon-right" />
              Generate Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default CollaborationSection;
