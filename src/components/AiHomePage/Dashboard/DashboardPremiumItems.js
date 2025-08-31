import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const DashboardPremiumItems = () => {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Function to fetch items from API
  const fetchItems = async (page = 1) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/items?page=${page}&limit=6`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setItems(data.items);
        setPagination(data.pagination);
        setCurrentPage(page);
      } else {
        throw new Error("Failed to fetch items");
      }
    } catch (err) {
      setError(err.message);
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch items on component mount
  useEffect(() => {
    fetchItems(currentPage);
  }, []);

  // Handle pagination click
  const handlePageChange = (page) => {
    if (page !== currentPage && page >= 1 && page <= pagination.totalPages) {
      fetchItems(page);
    }
  };

  // Enhanced renderPagination function with ellipsis
  const renderPagination = () => {
    const buttons = [];
    const maxVisiblePages = 2;
    const totalPages = pagination.totalPages;

    // Helper function to create page button
    const createPageButton = (pageNum, isActive = false) => (
      <li key={pageNum} className="page-item">
        <button
          onClick={() => handlePageChange(pageNum)}
          className={`page-link border-0 shadow-sm mx-1 ${
            isActive
              ? "bg-primary text-white fw-bold"
              : "bg-light text-primary hover-shadow"
          }`}
          style={{
            borderRadius: "8px",
            minWidth: "40px",
            transition: "all 0.3s ease",
          }}
        >
          {pageNum}
        </button>
      </li>
    );

    // Helper function to create ellipsis
    const createEllipsis = (key) => (
      <li key={key} className="page-item disabled">
        <span
          className="page-link border-0 bg-light text-muted mx-1"
          style={{
            borderRadius: "8px",
            minWidth: "40px",
            cursor: "default",
          }}
        >
          ...
        </span>
      </li>
    );

    // Previous button
    if (pagination.hasPrevPage) {
      buttons.push(
        <li key="prev" className="page-item">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            aria-label="Previous"
            className="page-link border-0 bg-light text-primary shadow-sm"
            style={{ borderRadius: "8px" }}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
        </li>
      );
    }

    // Logic for pagination with ellipsis
    if (totalPages <= maxVisiblePages + 2) {
      // Show all pages if total pages is small
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(createPageButton(i, i === currentPage));
      }
    } else {
      // Always show first page
      buttons.push(createPageButton(1, currentPage === 1));

      // Show ellipsis after first page if needed
      if (currentPage > 3) {
        buttons.push(createEllipsis("start-ellipsis"));
      }

      // Calculate start and end of middle section
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      // Adjust if we're near the beginning
      if (currentPage <= 3) {
        start = 2;
        end = Math.min(maxVisiblePages - 1, totalPages - 1);
      }

      // Adjust if we're near the end
      if (currentPage >= totalPages - 2) {
        start = Math.max(2, totalPages - maxVisiblePages + 2);
        end = totalPages - 1;
      }

      // Show middle pages
      for (let i = start; i <= end; i++) {
        buttons.push(createPageButton(i, i === currentPage));
      }

      // Show ellipsis before last page if needed
      if (currentPage < totalPages - 2) {
        buttons.push(createEllipsis("end-ellipsis"));
      }

      // Always show last page
      if (totalPages > 1) {
        buttons.push(createPageButton(totalPages, currentPage === totalPages));
      }
    }

    // Next button
    if (pagination.hasNextPage) {
      buttons.push(
        <li key="next" className="page-item">
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            aria-label="Next"
            className="page-link border-0 bg-light text-primary shadow-sm"
            style={{ borderRadius: "8px" }}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </li>
      );
    }

    return buttons;
  };

  if (loading) {
    return (
      <main className="min-vh-100 bg-light py-5" style={{ marginTop: "8rem" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6 text-center">
              <div className="card border-0 shadow-lg">
                <div className="card-body py-5">
                  <div
                    className="spinner-border text-primary mb-4"
                    style={{ width: "3rem", height: "3rem" }}
                    role="status"
                  >
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <h4 className="text-primary mb-2">Loading Premium Items</h4>
                  <p className="text-muted">Please wait while...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-vh-100 bg-light py-5" style={{ marginTop: "8rem" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="card border-0 shadow-lg">
                <div className="card-body text-center py-5">
                  <div className="text-danger mb-4">
                    <i className="fas fa-exclamation-triangle fa-3x"></i>
                  </div>
                  <h4 className="text-danger mb-3">
                    Oops! Something went wrong
                  </h4>
                  <p className="text-muted mb-4">{error}</p>
                  <button
                    className="btn btn-primary btn-lg px-4 shadow-sm"
                    onClick={() => fetchItems(currentPage)}
                    style={{ borderRadius: "25px" }}
                  >
                    <i className="fas fa-redo-alt me-2"></i>
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <Helmet>
        <title>Premium Items Collection | SeoLeadsPro.com</title>
        <meta
          name="description"
          content="Browse our exclusive Premium Items collection curated just for you. High-quality products with unbeatable value."
        />
        <meta
          property="og:title"
          content="Premium Items Collection | SeoLeadsPro.com"
        />
        <meta
          property="og:description"
          content="Explore a wide range of premium items tailored for quality and style. Buy now and enjoy exclusive offers!"
        />
      </Helmet>
      <main className="min-vh-100 bg-light py-5 rounded" style={{ marginTop: "8rem" }}>
        <div className="container">
          {/* Header Section */}
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h1 className="display-4 fw-bold text-primary mb-3">
                Premium Items Collection
              </h1>
              <p className="lead text-muted">
                Discover our carefully curated selection of premium products
              </p>
              <div
                className="border-bottom border-primary mx-auto"
                style={{ width: "100px", height: "3px" }}
              ></div>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="row justify-content-center">
              <div className="col-md-6">
                <div className="card border-0 shadow-lg text-center">
                  <div className="card-body py-5">
                    <div className="text-muted mb-4">
                      <i className="fas fa-box-open fa-4x"></i>
                    </div>
                    <h3 className="text-primary mb-3">No Items Available</h3>
                    <p className="text-muted">
                      We're currently updating our inventory. Please check back
                      soon!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Items Grid */}
              <div className="row g-4 mb-5">
                {items.map((item) => (
                  <div key={item._id} className="col-xl-4 col-lg-4 col-md-6">
                    <div
                      className="card h-100 border-0 shadow-sm hover-shadow-lg"
                      style={{
                        transition: "all 0.3s ease",
                        borderRadius: "15px",
                        overflow: "hidden",
                      }}
                    >
                      <div className="position-relative">
                        <img
                          src={item.imageUrl}
                          alt={item.itemName}
                          onError={(e) => {
                            e.target.src =
                              "https://placehold.co/400x250?text=No+Image+Available";
                          }}
                          className="card-img-top"
                          style={{
                            height: "250px",
                            objectFit: "cover",
                            transition: "transform 0.3s ease",
                          }}
                        />
                      </div>
                      <div className="card-body p-4">
                        <h5 className="card-title mb-3">
                          <Link
                            to={`/premium/${item.slug}/${item.itemId}`}
                            rel="noopener noreferrer"
                            className="text-decoration-none text-dark hover-text-primary"
                            style={{
                              transition: "color 0.3s ease",
                              fontWeight: "600",
                            }}
                          >
                            {item.itemName}
                          </Link>
                        </h5>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <div className="text-success">
                            <h4 className="mb-0 fw-bold">
                              <i className="fas fa-dollar-sign me-1"></i>
                              {item.price} USD
                            </h4>
                          </div>
                          <small className="text-muted">
                            <i className="fas fa-star text-warning me-1"></i>
                            Premium
                          </small>
                        </div>
                        <div className="d-grid gap-2">
                          <Link
                            to={`/item-buy/${item._id}`}
                            className="btn btn-primary btn-lg shadow-sm fw-bold"
                            style={{
                              backgroundColor: "#6171FF",
                              borderColor: "#6171FF",
                              borderRadius: "25px",
                            }}
                          >
                            <i className="fas fa-shopping-cart me-2"></i>
                            Buy Now
                          </Link>
                          {/* UPDATED LINK: Using slug and itemId */}
                          <Link
                            to={`/premium/${item.slug}/${item.itemId}`}
                            className="btn btn-outline-primary btn-sm shadow-sm"
                            style={{ borderRadius: "20px" }}
                          >
                            <i className="fas fa-eye me-1"></i>
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Enhanced Pagination with Ellipsis */}
              {pagination.totalPages > 1 && (
                <div className="row">
                  <div className="col-12">
                    <div
                      className="card border-0 shadow-sm"
                      style={{ borderRadius: "15px" }}
                    >
                      <div className="card-body py-4">
                        <nav aria-label="Page navigation">
                          <ul className="pagination justify-content-center mb-3">
                            {renderPagination()}
                          </ul>
                        </nav>
                        <div className="text-center text-muted">
                          <small>
                            Showing page {currentPage} of{" "}
                            {pagination.totalPages}
                            {pagination.totalItems &&
                              ` (${pagination.totalItems} items total)`}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Custom CSS for hover effects */}
      <style jsx>{`
        .hover-shadow:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }

        .hover-shadow-lg:hover {
          transform: translateY(-5px);
          box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.175) !important;
        }

        .hover-text-primary:hover {
          color: var(--bs-primary) !important;
        }

        .card-img-top:hover {
          transform: scale(1.05);
        }

        .page-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.1) !important;
        }

        @media (max-width: 768px) {
          .display-4 {
            font-size: 2rem;
          }

          .card-body {
            padding: 1rem !important;
          }

          .pagination {
            flex-wrap: wrap;
          }

          .page-item {
            margin-bottom: 0.25rem;
          }
        }
      `}</style>
    </>
  );
};

export default DashboardPremiumItems;
