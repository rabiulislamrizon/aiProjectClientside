import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { Link, useNavigate } from "react-router-dom";
import auth from "../../firebase.init";
import axios from "axios";

const NavBar = () => {
  const [user, loading, error] = useAuthState(auth);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [footerData, setFooterData] = useState({
    logo: { src: "", alt: "" },
  });
  const [footerLoading, setFooterLoading] = useState(true);
  const [footerError, setFooterError] = useState(null);

  // Cache keys for localStorage
  const CACHE_KEYS = {
    USER_DATA: "navbar_user_data",
    FOOTER_DATA: "navbar_footer_data",
    AUTH_STATE: "navbar_auth_state",
  };

  // Load cached data on component mount
  useEffect(() => {
    const loadCachedData = () => {
      try {
        // Load cached user data
        const cachedUserData = localStorage.getItem(CACHE_KEYS.USER_DATA);
        if (cachedUserData) {
          setUserData(JSON.parse(cachedUserData));
        }
        // Load cached footer data
        const cachedFooterData = localStorage.getItem(CACHE_KEYS.FOOTER_DATA);
        if (cachedFooterData) {
          setFooterData(JSON.parse(cachedFooterData));
          setFooterLoading(false);
        }
        // Load cached auth state
        const cachedAuthState = localStorage.getItem(CACHE_KEYS.AUTH_STATE);
        if (cachedAuthState) {
          const authData = JSON.parse(cachedAuthState);
          // Only use cached auth state if it's recent (less than 5 minutes old)
          if (Date.now() - authData.timestamp < 5 * 60 * 1000) {
            setAuthLoading(false);
          }
        }
      } catch (error) {
        console.error("Error loading cached data:", error);
      }
    };
    loadCachedData();
  }, []);

  // Handle Firebase auth state changes
  useEffect(() => {
    if (!loading) {
      setAuthLoading(false);
      // Cache auth state
      try {
        const authStateData = {
          hasUser: !!user,
          timestamp: Date.now(),
          userEmail: user?.email || null,
        };
        localStorage.setItem(
          CACHE_KEYS.AUTH_STATE,
          JSON.stringify(authStateData)
        );
      } catch (error) {
        console.error("Error caching auth state:", error);
      }
    }
  }, [user, loading]);

  // Fetch footer data with caching
  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        setFooterLoading(true);
        const response = await axios.get(
          "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/footer-section"
        );
        if (response.data.success) {
          // Transform API data to match our component structure
          const apiData = response.data.data;
          const transformedData = {
            ...apiData,
            logo: {
              src: apiData.middleSection?.logoUrl || "",
              alt: apiData.topSection?.logoText || "Aithm",
            },
          };

          setFooterData(transformedData);

          // Cache footer data
          try {
            localStorage.setItem(
              CACHE_KEYS.FOOTER_DATA,
              JSON.stringify(transformedData)
            );
            localStorage.setItem(
              "footer_data_timestamp",
              Date.now().toString()
            );
          } catch (error) {
            console.error("Error caching footer data:", error);
          }
        } else {
          setFooterError("Failed to fetch footer data");
        }
      } catch (err) {
        console.error("Error fetching footer data:", err);
        setFooterError("Error fetching footer data");
      } finally {
        setFooterLoading(false);
      }
    };

    // Only fetch if we don't have cached data or if it's been more than 1 hour
    const cachedFooterData = localStorage.getItem(CACHE_KEYS.FOOTER_DATA);
    const lastFetchTime = localStorage.getItem("footer_data_timestamp") || "0";
    const shouldFetch =
      !cachedFooterData ||
      Date.now() - parseInt(lastFetchTime) > 60 * 60 * 1000;

    if (shouldFetch) {
      fetchFooterData();
    } else {
      // If we have cached data, make sure it has the correct structure
      try {
        const parsedData = JSON.parse(cachedFooterData);
        if (!parsedData.logo) {
          // Transform cached data if it doesn't have the correct structure
          const transformedData = {
            ...parsedData,
            logo: {
              src: parsedData.middleSection?.logoUrl || "",
              alt: parsedData.topSection?.logoText || "Aithm",
            },
          };
          setFooterData(transformedData);
          localStorage.setItem(
            CACHE_KEYS.FOOTER_DATA,
            JSON.stringify(transformedData)
          );
        }
      } catch (error) {
        console.error("Error transforming cached footer data:", error);
        fetchFooterData();
      }
    }
  }, []);

  // Fetch user data with caching
  useEffect(() => {
    const fetchUserData = async () => {
      if (!user?.email) {
        setUserData(null);
        // Clear cached user data when no user
        try {
          localStorage.removeItem(CACHE_KEYS.USER_DATA);
        } catch (error) {
          console.error("Error clearing cached user data:", error);
        }
        return;
      }
      try {
        const response = await fetch(
          `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/users?userEmail=${user.email}`
        );
        const data = await response.json();
        if (data && data.length > 0) {
          const userData = data[0];
          setUserData(userData);
          // Cache user data
          try {
            localStorage.setItem(
              CACHE_KEYS.USER_DATA,
              JSON.stringify(userData)
            );
          } catch (error) {
            console.error("Error caching user data:", error);
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    // Only fetch user data if we have a user and either no cached data or cached data is stale
    if (user?.email) {
      const cachedUserData = localStorage.getItem(CACHE_KEYS.USER_DATA);
      const shouldFetch = !cachedUserData || !userData;
      if (shouldFetch) {
        fetchUserData();
      }
    }
  }, [user]);

  const handleSignout = async () => {
    try {
      await signOut(auth);
      // Clear all cached data on logout
      Object.values(CACHE_KEYS).forEach((key) => {
        try {
          localStorage.removeItem(key);
        } catch (error) {
          console.error(`Error clearing ${key} from localStorage:`, error);
        }
      });
      setUserData(null);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const toggleUserDropdown = () => {
    setUserDropdownOpen(!userDropdownOpen);
  };

  const closeUserDropdown = () => {
    setUserDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userDropdownOpen &&
        !event.target.closest(".user-dropdown-container")
      ) {
        closeUserDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userDropdownOpen]);

  // Get logo source with fallback
  const getLogoSrc = () => {
    if (footerLoading) return "";
    if (footerError) return "";
    return footerData?.logo?.src || "";
  };

  // Get logo alt text with fallback
  const getLogoAlt = () => {
    if (footerLoading) return "";
    if (footerError) return "";
    return footerData?.logo?.alt;
  };

  return (
    <>
      <div className="navbar-area" id="navbar">
        <div className="container">
          <nav className="navbar navbar-expand-lg">
            {/* Dynamic logo from API */}
            <Link className="navbar-brand" to="/">
              {footerLoading ? (
                <span></span>
              ) : footerError ? (
                <span>Logo</span>
              ) : (
                <img src={getLogoSrc()} alt={getLogoAlt()} />
              )}
            </Link>

            <div className="other-all-option">
              <a
                className="navbar-toggler"
                data-bs-toggle="offcanvas"
                href="#navbarOffcanvas"
                role="button"
                aria-controls="navbarOffcanvas"
              >
                <span className="burger-menu">
                  <span className="top-bar"></span>
                  <span className="middle-bar"></span>
                  <span className="bottom-bar"></span>
                </span>
              </a>
            </div>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav">
                {/* <li className="nav-item">
                  <a
                    href="javascript:void(0)"
                    className="dropdown-toggle nav-link active"
                  >
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <Link to="/about" className="nav-link">
                    {" "}
                    About Us{" "}
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/contact" className="nav-link">
                    {" "}
                    Contact{" "}
                  </Link>
                </li> */}
              </ul>
              <div className="others-option d-flex align-items-center">
                {/* Authentication Options */}
                <div className="option-item">
                  {user ? (
                    <div className="user-dropdown-container">
                      <button
                        className="default-btn user-dropdown-toggle"
                        onClick={toggleUserDropdown}
                      >
                        <div className="user-info">
                          {userData?.profileURL ? (
                            <img
                              src={userData.profileURL}
                              alt={userData?.userName || "User"}
                              className="user-avatar"
                            />
                          ) : (
                            <div className="user-avatar-placeholder">
                              <i className="bx bx-user"></i>
                            </div>
                          )}
                          <span>
                            {userData?.userName ||
                              user.displayName ||
                              "Dashboard"}
                          </span>
                        </div>
                        <i
                          className={`bx bx-chevron-${
                            userDropdownOpen ? "up" : "down"
                          } ms-2`}
                        ></i>
                      </button>

                      {userDropdownOpen && (
                        <div className="user-dropdown-menu">
                          <div className="user-dropdown-header">
                            {userData?.profileURL ? (
                              <img
                                src={userData.profileURL}
                                alt={userData?.userName || "User"}
                                className="user-avatar-large"
                              />
                            ) : (
                              <div className="user-avatar-placeholder-large">
                                <i className="bx bx-user"></i>
                              </div>
                            )}
                            <div className="user-details">
                              <div className="user-name">
                                {userData?.userName ||
                                  user.displayName ||
                                  "User"}
                              </div>
                              <div className="user-email">{user.email}</div>
                              <div className="user-role">
                                <span
                                  className={`badge text-uppercase ${
                                    userData?.userRole === "Admin"
                                      ? "bg-danger"
                                      : "bg-primary"
                                  }`}
                                >
                                  {userData?.userRole || "Member"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="user-dropdown-body">
                            <Link
                              className="dropdown-item"
                              to="/user/dashboard"
                              onClick={closeUserDropdown}
                            >
                              <i className="bx bx-home"></i>
                              <span>Dashboard</span>
                            </Link>
                            {userData?.userRole === "Admin" && (
                              <Link
                                className="dropdown-item"
                                to="/admin/dashboard"
                                onClick={closeUserDropdown}
                              >
                                <i className="bx bx-shield-quarter"></i>
                                <span>Admin Panel</span>
                              </Link>
                            )}

                            {userData?.currentBalance !== undefined && (
                              <div className="dropdown-item balance-info">
                                <i className="bx bx-wallet"></i>
                                <span>Credits: {userData.currentBalance}</span>
                              </div>
                            )}
                          </div>

                          <div className="user-dropdown-footer">
                            <button
                              className="dropdown-item logout-btn"
                              onClick={handleSignout}
                            >
                              <i className="bx bx-log-out"></i>
                              <span>Logout</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="auth-buttons">
                      <Link to="/login" className="btn-outline">
                        Login
                      </Link>
                      <Link to="/register" className="default-btn">
                        <span>Register</span>{" "}
                        <i className="bx bx-chevron-right"></i>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="responsive-navbar offcanvas offcanvas-end"
        data-bs-backdrop="static"
        tabIndex={-1}
        id="navbarOffcanvas"
      >
        <div className="offcanvas-header">
          <Link className="logo d-inline-block" to="/">
            {footerLoading ? (
              <span>Loading...</span>
            ) : footerError ? (
              <span>Aithm</span>
            ) : (
              <img
                src={getLogoSrc()}
                alt={getLogoAlt()}
                style={{ maxHeight: "40px" }}
              />
            )}
          </Link>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body">
          <div className="accordion" id="navbarAccordion">
            <div className="accordion-item">
              <button
                className="accordion-button collapsed active"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="false"
                aria-controls="collapseTwo"
              >
                Home
              </button>
            </div>
            <div className="accordion-item">
              <Link
                className="accordion-link without-icon"
                to="/about"
                data-bs-dismiss="offcanvas"
              >
                About Us
              </Link>
            </div>
            <div className="accordion-item">
              <Link
                className="accordion-link without-icon"
                to="/contact"
                data-bs-dismiss="offcanvas"
              >
                Contact
              </Link>
            </div>

            {/* Mobile Authentication Options */}
            <div className="accordion-item mt-3">
              {user ? (
                <div className="mobile-user-dropdown">
                  <button
                    className="accordion-button mobile-user-toggle"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mobileUserDropdown"
                    aria-expanded="false"
                    aria-controls="mobileUserDropdown"
                  >
                    <div className="d-flex align-items-center">
                      {userData?.profileURL ? (
                        <img
                          src={userData.profileURL}
                          alt={userData?.userName || "User"}
                          className="user-avatar me-2"
                        />
                      ) : (
                        <div className="user-avatar-placeholder me-2">
                          <i className="bx bx-user"></i>
                        </div>
                      )}
                      <span>
                        {userData?.userName || user.displayName || "Dashboard"}
                      </span>
                    </div>
                    <i className="bx bx-chevron-down ms-auto"></i>
                  </button>

                  <div
                    className="collapse mobile-dropdown-menu"
                    id="mobileUserDropdown"
                    data-bs-parent="#navbarAccordion"
                  >
                    <div className="mobile-user-info">
                      <div className="d-flex align-items-center mb-3">
                        {userData?.profileURL ? (
                          <img
                            src={userData.profileURL}
                            alt={userData?.userName || "User"}
                            className="user-avatar-large me-3"
                          />
                        ) : (
                          <div className="user-avatar-placeholder-large me-3">
                            <i className="bx bx-user"></i>
                          </div>
                        )}
                        <div>
                          <div className="user-name">
                            {userData?.userName || user.displayName || "User"}
                          </div>
                          <div className="user-email">{user.email}</div>
                          <div className="user-role mt-1">
                            <span
                              className={`badge ${
                                userData?.userRole === "Admin"
                                  ? "bg-danger"
                                  : "bg-primary"
                              }`}
                            >
                              {userData?.userRole || "Member"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {userData?.currentBalance !== undefined && (
                        <div className="mobile-balance-info mb-3 text-dark">
                          <i className="bx bx-wallet me-2"></i>
                          {userData.currentBalance === 0 ? (
                            <Link
                              to="/user/select-package"
                              className="text-warning fw-bold"
                            >
                              Buy Credits
                            </Link>
                          ) : (
                            <span>Credits: {userData.currentBalance}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <Link
                      className="mobile-dropdown-item"
                      to="/user/dashboard"
                      data-bs-dismiss="offcanvas"
                    >
                      <i className="bx bx-home"></i>
                      <span>Dashboard</span>
                    </Link>
                    {userData?.userRole === "Admin" && (
                      <Link
                        className="mobile-dropdown-item"
                        to="/admin/dashboard"
                        data-bs-dismiss="offcanvas"
                      >
                        <i className="bx bx-shield-quarter"></i>
                        <span>Admin Panel</span>
                      </Link>
                    )}
                    <Link
                      className="mobile-dropdown-item"
                      to="/profile"
                      data-bs-dismiss="offcanvas"
                    >
                      <i className="bx bx-user"></i>
                      <span>My Profile</span>
                    </Link>

                    {userData?.userRole === "Admin" && (
                      <Link
                        className="mobile-dropdown-item"
                        to="/settings"
                        data-bs-dismiss="offcanvas"
                      >
                        <i className="bx bx-cog"></i>
                        <span>Settings</span>
                      </Link>
                    )}

                    <button
                      className="mobile-dropdown-item mobile-logout-btn"
                      onClick={handleSignout}
                      data-bs-dismiss="offcanvas"
                    >
                      <i className="bx bx-log-out"></i>
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mobile-auth-buttons">
                  <a
                    href="/login"
                    className="btn-outline w-100 mb-2"
                    data-bs-dismiss="offcanvas"
                  >
                    Login
                  </a>
                  <a
                    href="/register"
                    className="default-btn w-100"
                    data-bs-dismiss="offcanvas"
                  >
                    <span>Register</span>{" "}
                    <i className="bx bx-chevron-right"></i>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add custom CSS for the dropdown */}
      <style jsx>{`
        .user-dropdown-container {
          position: relative;
        }

        .user-dropdown-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px;
          min-width: 180px;
        }

        .user-info {
          display: flex;
          align-items: center;
        }

        .user-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          margin-right: 8px;
          object-fit: cover;
        }

        .user-avatar-placeholder {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #e9ecef;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 8px;
          color: #6c757d;
        }

        .user-dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          background: white;
          border-radius: 8px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          min-width: 280px;
          z-index: 1000;
          margin-top: 10px;
          overflow: hidden;
        }

        .user-dropdown-header {
          padding: 20px;
          background: #f8f9fa;
          border-bottom: 1px solid #e9ecef;
          display: flex;
          align-items: center;
        }

        .user-avatar-large {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          margin-right: 15px;
          object-fit: cover;
        }

        .user-avatar-placeholder-large {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #e9ecef;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
          color: #6c757d;
          font-size: 24px;
        }

        .user-details {
          flex: 1;
        }

        .user-name {
          font-weight: 600;
          margin-bottom: 4px;
        }

        .user-email {
          font-size: 13px;
          color: #6c757d;
          margin-bottom: 6px;
        }

        .user-role {
          display: flex;
          flex-wrap: wrap;
        }

        .user-dropdown-body {
          padding: 10px 0;
        }

        .user-dropdown-body .dropdown-item {
          display: flex;
          align-items: center;
          padding: 12px 20px;
          color: #333;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .user-dropdown-body .dropdown-item:hover {
          background: #cbe1faff;
          color: #000000;
        }

        .user-dropdown-body .dropdown-item i {
          font-size: 20px;
          margin-right: 12px;
          color: #6b7280;
          width: 24px;
          text-align: center;
        }

        .user-dropdown-body .dropdown-item:hover i {
          color: #2563eb;
        }

        .balance-info {
          display: flex;
          align-items: center;
          padding: 12px 20px;
          color: #333;
          background: #f8f9fa;
          margin: 10px 20px;
          border-radius: 6px;
        }

        .balance-info i {
          font-size: 20px;
          margin-right: 12px;
          color: #28a745;
        }

        .user-dropdown-footer {
          border-top: 1px solid #e9ecef;
          padding: 10px 0;
        }

        .logout-btn {
          border: none;
          background: none;
          width: 100%;
          text-align: left;
          cursor: pointer;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          color: #333;
          transition: all 0.3s ease;
        }

        .logout-btn:hover {
          color: #dc2626;
          background: #f8f9fa;
        }

        .logout-btn:hover i {
          color: #dc2626;
        }

        .auth-buttons {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .btn-outline {
          padding: 10px 20px;
          border: 2px solid #2563eb;
          color: #2563eb;
          border-radius: 4px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .btn-outline:hover {
          background: #2563eb;
          color: white;
        }

        /* Mobile dropdown styles */
        .mobile-user-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 4px;
          font-weight: 500;
        }

        .mobile-user-info {
          padding: 15px;
          background: #f8f9fa;
          border-radius: 6px;
          margin-bottom: 10px;
        }

        .mobile-balance-info {
          display: flex;
          align-items: center;
          padding: 10px;
          background: #e9ecef;
          border-radius: 6px;
          font-weight: 500;
        }

        .mobile-balance-info i {
          font-size: 18px;
          margin-right: 8px;
          color: #28a745;
        }

        .mobile-dropdown-menu {
          padding: 0;
        }

        .mobile-dropdown-item {
          display: flex;
          align-items: center;
          padding: 12px 15px;
          color: #333;
          text-decoration: none;
          transition: all 0.3s ease;
          border-bottom: 1px solid #f0f0f0;
        }

        .mobile-dropdown-item:hover {
          background: #5b85afff;
          color: #ffffff;
        }

        .mobile-dropdown-item i {
          font-size: 20px;
          margin-right: 12px;
          color: #6b7280;
          width: 24px;
          text-align: center;
        }

        .mobile-dropdown-item:hover i {
          color: #2563eb;
        }

        .mobile-logout-btn {
          border: none;
          background: none;
          width: 100%;
          text-align: left;
          cursor: pointer;
          color: #333;
          border-bottom: none;
        }

        .mobile-logout-btn:hover {
          color: #dc2626;
        }

        .mobile-logout-btn:hover i {
          color: #dc2626;
        }

        .mobile-auth-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 10px 0;
        }

        .mobile-auth-buttons .btn-outline {
          text-align: center;
        }
      `}</style>
    </>
  );
};
export default NavBar;
