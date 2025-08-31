import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HomeItems = () => {
  const [premiumItems, setPremiumItems] = useState([]);

  useEffect(() => {
    const fetchPremiumItems = async () => {
      try {
        const response = await fetch(
          "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/items?page=1&limit=3"
        );
        const data = await response.json();
        if (data.success) {
          setPremiumItems(data.items);
        }
      } catch (error) {
        console.error("Error fetching premium items:", error);
      }
    };

    fetchPremiumItems();
  }, []);

  return (
    <>
      <section className="how-tool-work">
        <div className="container">
          <div className="how-tool-work__title-box">
            <h2 className="how-tool-work__title">
              Premium <span>Items</span> Collection
            </h2>
          </div>
          <div className="row">
            {premiumItems.map((item, index) => (
              <div
                key={item._id}
                className="col-xl-4 col-lg-4 wow fadeInUp animated"
                data-wow-delay={`${(index + 1) * 100}ms`}
                style={{
                  visibility: "visible",
                  animationDelay: `${(index + 1) * 100}ms`,
                  animationName: "fadeInUp",
                }}
              >
                <div className="how-tool-work__single">
                  <div className="how-tool-work__shape-1" />
                  <div className="how-tool-work__single-inner">
                    <div className="how-tool-work__img">
                      <img
                        src={item.imageUrl}
                        alt={item.itemName}
                        onError={(e) => {
                          e.target.src =
                            "https://placehold.co/400x250?text=No+Image";
                        }}
                      />
                    </div>
                    <div className="how-tool-work__content">
                      <h3 className="how-tool-work__title-two">
                        <Link to={`/premium/${item.slug}/${item.itemId}`}>
                          {item.itemName}
                        </Link>
                      </h3>

                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span
                          className="fw-bold"
                          style={{
                            color: "var(--thm-base)",
                          }}
                        >
                          ${item.price} USD
                        </span>
                        <span
                          className="badge text-white"
                          style={{
                            backgroundColor: "var(--thm-base)",
                          }}
                        >
                          Premium
                        </span>
                      </div>

                      <div className="d-grid gap-2 mt-3">
                        <Link
                          to={`/item-buy/${item._id}`}
                          className="btn btn-sm btn-primary fw-bold shadow-sm"
                          style={{ borderRadius: "20px" }}
                        >
                          <i className="fas fa-shopping-cart me-1"></i> Buy Now
                        </Link>
                        <Link
                          to={`/premium/${item.slug}/${item.itemId}`}
                          className="btn btn-sm btn-outline-primary shadow-sm"
                          style={{
                            borderRadius: "20px",
                            color: "var(--thm-base)",
                          }}
                        >
                          <i className="fas fa-eye me-1"></i> View
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="core-feature__content-two__btn-box text-center mt-4">
            <Link
              to="/premium-items"
              className="thm-btn-two core-feature__content-two-btn"
            >
              View All Premium Items
              <i className="icon-next" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeItems;
