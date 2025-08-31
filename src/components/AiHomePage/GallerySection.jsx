import React, { useState, useEffect } from "react";

const GallerySection = () => {
  const [galleryData, setGalleryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGalleryData = async () => {
      try {
        const response = await fetch('https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/gallery-section');
        if (!response.ok) {
          throw new Error('Failed to fetch gallery data');
        }
        const result = await response.json();
        if (result.success) {
          setGalleryData(result.data);
        } else {
          throw new Error(result.message || 'Failed to fetch gallery data');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryData();
    
    // Optional: Set up auto-refresh every 5 minutes
    const intervalId = setInterval(fetchGalleryData, 300000);
    
    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  // Define the column image counts pattern: [1, 2, 3, 3, 2, 1]
  const columnImageCounts = [1, 2, 3, 3, 2, 1];

  // Function to split images into columns based on the pattern
  const splitImagesIntoColumns = (images) => {
    if (!images || images.length === 0) return [];
    
    let startIndex = 0;
    return columnImageCounts.map(count => {
      const columnImages = images.slice(startIndex, startIndex + count);
      startIndex += count;
      return columnImages;
    });
  };

  if (loading) {
    return <div className="text-center py-5">Loading gallery...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">Error loading gallery: {error}</div>;
  }

  if (!galleryData || !galleryData.isActive) {
    return null; // Don't render anything if gallery is inactive
  }

  const columns = splitImagesIntoColumns(galleryData.images);

  return (
    <>
      <section className="gallery-one brand-two">
        <div className="container">
          <div className="gallery-one__title-box">
            <h3 className="gallery-one__title-one">{galleryData.titleOne}</h3>
            <h3 className="gallery-one__title-two">{galleryData.titleTwo}</h3>
          </div>
          <div className="gallery-one__inner">
            <div className="gallery-one__btn-box">
              <a href={galleryData.buttonLink} className="thm-btn-three gallery-one__btn">
                <span className="icon-right" />
                {galleryData.buttonText}
              </a>
            </div>
            <ul className="row gallery-one__list">
              {columns.map((column, columnIndex) => (
                <li key={columnIndex} className="col-xl-2 col-lg-2 col-md-2">
                  {column.map((image) => (
                    <div key={image.id} className="gallery-one__single">
                      <div className="gallery-one__img">
                        <img src={image.url} alt={image.alt} />
                      </div>
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default GallerySection;