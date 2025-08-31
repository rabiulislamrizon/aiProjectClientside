import React, { useState, useEffect } from "react";

const BrandSection = () => {
  const [brandData, setBrandData] = useState({
    title: {
      prefix: "Trusted by",
      count: 10.8,
      suffix: "k+ teams, agencies and freelancers.",
    },
    shapes: [
      {
        id: 1,
        className: "brand-one__shape-1 zoominout",
        imageUrl: "/images/shapes/brand-one-shape-1.png",
      },
      {
        id: 2,
        className: "brand-one__shape-2 float-bob-x",
        imageUrl: "/images/shapes/brand-one-shape-2.png",
      },
      {
        id: 3,
        className: "brand-one__shape-3 zoominout",
        imageUrl: "/images/shapes/brand-one-shape-3.png",
      },
    ],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch brand section data from the API
    const fetchBrandData = async () => {
      try {
        const response = await fetch("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/brand-section");
        const result = await response.json();

        if (result.success && result.data) {
          setBrandData(result.data);
        }
      } catch (error) {
        console.error("Error fetching brand section data:", error);
        // Keep using default data if fetch fails
      } finally {
        setIsLoading(false);
      }
    };

    fetchBrandData();
  }, []);

  if (isLoading) {
    return <div ></div>;
  }

  return (
    <>
      <section className="brand-one">
        <div className="container">
          <div className="brand-one__title-box">
            {/* Render shape elements based on data */}
            {brandData.shapes
              .filter((shape) => shape.id <= 2) // Only first two shapes are in the title box
              .map((shape) => (
                <div key={shape.id} className={shape.className}>
                  <img src={shape.imageUrl} alt="" />
                </div>
              ))}
            <div className="brand-one__title count-box">
              {brandData.title.prefix}
              <span
                className="count-text"
                data-stop={brandData.title.count}
                data-speed={1500}
              >
                {" "}{brandData.title.count}
              </span>
              <span>{brandData.title.suffix.split(" ")[0]}</span>{" "}
              {brandData.title.suffix.split(" ").slice(1).join(" ")}
            </div>
          </div>
          <div className="brand-one__brand-list-box">
            {/* Render the third shape */}
            {brandData.shapes
              .filter((shape) => shape.id === 3)
              .map((shape) => (
                <div key={shape.id} className={shape.className}>
                  <img src={shape.imageUrl} alt="images" />
                </div>
              ))}

            {/* First row of logos */}
            <ul className="brand-one__list">
              {brandData.brandLogos
                .filter((logo) => logo.row === 1)
                .map((logo) => (
                  <li key={logo.id}>
                    <div className="brand-one__brand-img">
                      <img
                        src={logo.imageUrl}
                        alt="brand-img"
                        width={155}
                        height={50}
                      />
                    </div>
                  </li>
                ))}
            </ul>

            {/* Second row of logos */}
            <ul className="brand-one__list brand-one__list-2">
              {brandData.brandLogos
                .filter((logo) => logo.row === 2)
                .map((logo) => (
                  <li key={logo.id}>
                    <div className="brand-one__brand-img">
                      <img
                        src={logo.imageUrl}
                        alt="brand-img"
                        width={155}
                        height={50}
                      />
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default BrandSection;
