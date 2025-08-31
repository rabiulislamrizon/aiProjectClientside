// // import { Link } from "lucide-react";
// // import React from "react";

// // const Footer = () => {
// //   return (
// //     <>
// //       <div className="footer-area">
// //         <div className="footer-top-info">
// //           <div className="container-fluid">
// //             <div className="row g-0 align-items-center">
// //               <div className="col-lg-6">
// //                 <div className="footer-image">
// //                   <a
// //                     className="popup-youtube"
// //                     href="https://youtu.be/VDVHbd3nNrM?si=atnpL-PwDDJ8DX6h"
// //                   >
// //                     <img src="assets/img/all-img/image-1.jpg" alt="image" />
// //                   </a>
// //                   <span id="tooltip">play</span>
// //                 </div>
// //               </div>
// //               <div className="col-lg-6">
// //                 <div className="content ft-shape">
// //                   <div className="logo">
// //                     <h2>MeetAI</h2>
// //                   </div>
// //                   <p>
// //                     Aithm is poised to revolutionize the way we live and work,
// //                     offering unprecedented possibilities for innovation and
// //                     efficiency.
// //                   </p>
// //                   <ul>
// //                     <li>
// //                       <a href="https://www.facebook.com/" target="_blank">
// //                         <i className="bx bxl-facebook" />
// //                       </a>
// //                     </li>
// //                     <li>
// //                       <a href="https://www.instagram.com/" target="_blank">
// //                         <i className="bx bxl-instagram" />
// //                       </a>
// //                     </li>
// //                     <li>
// //                       <a href="https://twitter.com/" target="_blank">
// //                         <i className="bx bxl-twitter" />
// //                       </a>
// //                     </li>
// //                     <li>
// //                       <a href="https://www.linkedin.com" target="_blank">
// //                         <i className="bx bxl-linkedin-square" />
// //                       </a>
// //                     </li>
// //                   </ul>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="footer-widget-info ptb-100">
// //           <div className="container">
// //             <div className="row">
// //               <div className="col-lg-6 col-sm-12 col-md-12">
// //                 <div className="subscribe-area">
// //                   <img
// //                     src="https://res.cloudinary.com/dpejluasa/image/upload/v1756099030/wzxvex4d9zzpycu7t30k.png"
// //                     alt="Aithm Logo"
// //                     width={250}
// //                   />
// //                   <p>
// //                     Artificial Intelligence is a transformation field of
// //                     computer science that empowers machines to perform
// //                   </p>
// //                 </div>
// //               </div>
// //               <div className="col-lg-3 col-sm-6 col-md-4">
// //                 <div className="footer-widget">
// //                   <h4>Quick Links</h4>
// //                   <ul>
// //                     <li>
// //                       <a href="index.html">Home</a>
// //                     </li>
// //                     <li>
// //                       <a href="about.html">About Us</a>
// //                     </li>
// //                     <li>
// //                       <a href="gallery.html">Gallery</a>
// //                     </li>
// //                     <li>
// //                       <a href="portfolio.html">Portfolio</a>
// //                     </li>
// //                     <li>
// //                       <a href="team.html">Developers</a>
// //                     </li>
// //                     <li>
// //                       <a href="contact.html">Contact Us</a>
// //                     </li>
// //                   </ul>
// //                 </div>
// //               </div>

// //               <div className="col-lg-3 col-sm-6 col-md-4">
// //                 <div className="footer-widget">
// //                   <h4>Contact</h4>
// //                   <span>175 5th Ave, New York, NY 10010, USA</span>
// //                   <a className="ft-mail" href="mailto:info@aithm.com">
// //                     info@aithm.com
// //                   </a>
// //                   <a className="ft-number" href="tel:+18408412569">
// //                     +1 840 841 25 69
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="copy-right-area">
// //           <div className="container">
// //             <div className="row">
// //               <div className="col-xl-4 col-lg-5">
// //                 <div className="cpr-left">
// //                   <p>Copyright© 2024 Aithm. All rights reserved.</p>
// //                 </div>
// //               </div>
// //               <div className="col-xl-8 col-lg-7">
// //                 <div className="cpr-right">
// //                   <ul>
// //                     <li>
// //                       <a href="term-condition.html">Term of services</a>
// //                     </li>
// //                     <li>
// //                       <a href="privacy-policy.html">Privacy Policy</a>
// //                     </li>
// //                     <li>
// //                       <a href="cookie-policy.html">Cookie Policy</a>
// //                     </li>
// //                   </ul>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //       <div className="go-top active">
// //         <i className="bx bx-up-arrow-alt" />
// //       </div>
// //     </>
// //   );
// // };

// // export default Footer;

// // import { useState, useEffect } from "react";
// // import { Link } from "lucide-react";

// // const Footer = () => {
// //   const [footerData, setFooterData] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     const fetchFooterData = async () => {
// //       try {
// //         setLoading(true);
// //         const response = await fetch('/api/footer-section');

// //         if (!response.ok) {
// //           throw new Error(`HTTP error! Status: ${response.status}`);
// //         }

// //         const result = await response.json();

// //         if (result.success && result.data) {
// //           setFooterData(result.data);
// //         } else {
// //           throw new Error(result.message || "Failed to fetch footer data");
// //         }
// //       } catch (err) {
// //         console.error("Error fetching footer data:", err);
// //         setError(err.message);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchFooterData();
// //   }, []);

// //   if (loading) {
// //     return <div className="text-center py-8">Loading footer...</div>;
// //   }

// //   if (error) {
// //     return <div className="text-center py-8 text-red-500">Error loading footer: {error}</div>;
// //   }

// //   if (!footerData || !footerData.isActive) {
// //     return null; // Don't render footer if inactive
// //   }

// //   const { topSection, middleSection, bottomSection } = footerData;

// //   return (
// //     <>
// //       <div className="footer-area">
// //         <div className="footer-top-info">
// //           <div className="container-fluid">
// //             <div className="row g-0 align-items-center">
// //               <div className="col-lg-6">
// //                 <div className="footer-image">
// //                   <a
// //                     className="popup-youtube"
// //                     href={topSection.videoUrl}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                   >
// //                     <img src={topSection.imageUrl} alt="footer visual" />
// //                   </a>
// //                   <span id="tooltip">{topSection.tooltipText}</span>
// //                 </div>
// //               </div>
// //               <div className="col-lg-6">
// //                 <div className="content ft-shape">
// //                   <div className="logo">
// //                     <h2>{topSection.logoText}</h2>
// //                   </div>
// //                   <p>{topSection.description}</p>
// //                   <ul>
// //                     {topSection.socialLinks.map((link, index) => (
// //                       link.isActive && (
// //                         <li key={index}>
// //                           <a href={link.url} target="_blank" rel="noopener noreferrer">
// //                             <i className={`bx bxl-${link.platform}`} />
// //                           </a>
// //                         </li>
// //                       )
// //                     ))}
// //                   </ul>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="footer-widget-info ptb-100">
// //           <div className="container">
// //             <div className="row">
// //               <div className="col-lg-6 col-sm-12 col-md-12">
// //                 <div className="subscribe-area">
// //                   <img
// //                     src={middleSection.logoUrl}
// //                     alt="Company Logo"
// //                     width={250}
// //                   />
// //                   <p>{middleSection.description}</p>
// //                 </div>
// //               </div>
// //               <div className="col-lg-3 col-sm-6 col-md-4">
// //                 <div className="footer-widget">
// //                   <h4>Quick Links</h4>
// //                   <ul>
// //                     {middleSection.quickLinks.map((link, index) => (
// //                       link.isActive && (
// //                         <li key={index}>
// //                           <a href={link.url}>{link.text}</a>
// //                         </li>
// //                       )
// //                     ))}
// //                   </ul>
// //                 </div>
// //               </div>
// //               <div className="col-lg-3 col-sm-6 col-md-4">
// //                 <div className="footer-widget">
// //                   <h4>Contact</h4>
// //                   <span>{middleSection.contactInfo.address}</span>
// //                   <a className="ft-mail" href={`mailto:${middleSection.contactInfo.email}`}>
// //                     {middleSection.contactInfo.email}
// //                   </a>
// //                   <a className="ft-number" href={`tel:${middleSection.contactInfo.phone}`}>
// //                     {middleSection.contactInfo.phone}
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="copy-right-area">
// //           <div className="container">
// //             <div className="row">
// //               <div className="col-xl-4 col-lg-5">
// //                 <div className="cpr-left">
// //                   <p>{bottomSection.copyrightText}</p>
// //                 </div>
// //               </div>
// //               <div className="col-xl-8 col-lg-7">
// //                 <div className="cpr-right">
// //                   <ul>
// //                     {bottomSection.legalLinks.map((link, index) => (
// //                       link.isActive && (
// //                         <li key={index}>
// //                           <a href={link.url}>{link.text}</a>
// //                         </li>
// //                       )
// //                     ))}
// //                   </ul>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //       <div className="go-top active">
// //         <i className="bx bx-up-arrow-alt" />
// //       </div>
// //     </>
// //   );
// // };

// // export default Footer;

// import { useState, useEffect } from "react";
// import { Link } from "lucide-react";

// const Footer = () => {
//   const [footerData, setFooterData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   // New state for modal
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [currentVideoUrl, setCurrentVideoUrl] = useState("");

//   useEffect(() => {
//     const fetchFooterData = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch('/api/footer-section');

//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const result = await response.json();

//         if (result.success && result.data) {
//           setFooterData(result.data);
//         } else {
//           throw new Error(result.message || "Failed to fetch footer data");
//         }
//       } catch (err) {
//         console.error("Error fetching footer data:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchFooterData();
//   }, []);

//   // Function to convert YouTube URL to embed format
//   const convertToEmbedUrl = (url) => {
//     if (!url) return "";

//     // Extract video ID from different URL formats
//     let videoId = "";
//     if (url.includes("youtube.com/watch")) {
//       videoId = new URL(url).searchParams.get("v");
//     } else if (url.includes("youtu.be/")) {
//       videoId = url.split("youtu.be/")[1]?.split("?")[0];
//     } else if (url.includes("youtube.com/embed/")) {
//       videoId = url.split("embed/")[1]?.split("?")[0];
//     }

//     return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
//   };

//   // Function to open video modal
//   const openVideoModal = (url) => {
//     const embedUrl = convertToEmbedUrl(url);
//     setCurrentVideoUrl(embedUrl);
//     setIsModalOpen(true);
//   };

//   // Function to close modal
//   const closeModal = () => {
//     setIsModalOpen(false);
//     setCurrentVideoUrl("");
//   };

//   if (loading) {
//     return <div className="text-center py-8">Loading footer...</div>;
//   }
//   if (error) {
//     return <div className="text-center py-8 text-red-500">Error loading footer: {error}</div>;
//   }
//   if (!footerData || !footerData.isActive) {
//     return null; // Don't render footer if inactive
//   }

//   const { topSection, middleSection, bottomSection } = footerData;

//   return (
//     <>
//       <div className="footer-area">
//         <div className="footer-top-info">
//           <div className="container-fluid">
//             <div className="row g-0 align-items-center">
//               <div className="col-lg-6">
//                 <div className="footer-image">
//                   {/* Modified to open modal instead of new tab */}
//                   <button
//                     className="popup-youtube"
//                     onClick={() => openVideoModal(topSection.videoUrl)}
//                     style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
//                   >
//                     <img src={topSection.imageUrl} alt="footer visual" />
//                   </button>
//                   <span id="tooltip">{topSection.tooltipText}</span>
//                 </div>
//               </div>
//               <div className="col-lg-6">
//                 <div className="content ft-shape">
//                   <div className="logo">
//                     <h2>{topSection.logoText}</h2>
//                   </div>
//                   <p>{topSection.description}</p>
//                   <ul>
//                     {topSection.socialLinks.map((link, index) => (
//                       link.isActive && (
//                         <li key={index}>
//                           <a href={link.url} target="_blank" rel="noopener noreferrer">
//                             <i className={`bx bxl-${link.platform}`} />
//                           </a>
//                         </li>
//                       )
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="footer-widget-info ptb-100">
//           <div className="container">
//             <div className="row">
//               <div className="col-lg-6 col-sm-12 col-md-12">
//                 <div className="subscribe-area">
//                   <img
//                     src={middleSection.logoUrl}
//                     alt="Company Logo"
//                     width={250}
//                   />
//                   <p>{middleSection.description}</p>
//                 </div>
//               </div>
//               <div className="col-lg-3 col-sm-6 col-md-4">
//                 <div className="footer-widget">
//                   <h4>Quick Links</h4>
//                   <ul>
//                     {middleSection.quickLinks.map((link, index) => (
//                       link.isActive && (
//                         <li key={index}>
//                           <a href={link.url}>{link.text}</a>
//                         </li>
//                       )
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//               <div className="col-lg-3 col-sm-6 col-md-4">
//                 <div className="footer-widget">
//                   <h4>Contact</h4>
//                   <span>{middleSection.contactInfo.address}</span>
//                   <a className="ft-mail" href={`mailto:${middleSection.contactInfo.email}`}>
//                     {middleSection.contactInfo.email}
//                   </a>
//                   <a className="ft-number" href={`tel:${middleSection.contactInfo.phone}`}>
//                     {middleSection.contactInfo.phone}
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="copy-right-area">
//           <div className="container">
//             <div className="row">
//               <div className="col-xl-4 col-lg-5">
//                 <div className="cpr-left">
//                   <p>{bottomSection.copyrightText}</p>
//                 </div>
//               </div>
//               <div className="col-xl-8 col-lg-7">
//                 <div className="cpr-right">
//                   <ul>
//                     {bottomSection.legalLinks.map((link, index) => (
//                       link.isActive && (
//                         <li key={index}>
//                           <a href={link.url}>{link.text}</a>
//                         </li>
//                       )
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="go-top active">
//         <i className="bx bx-up-arrow-alt" />
//       </div>

//       {/* Video Modal */}
//       {isModalOpen && (
//         <div
//           className="modal-overlay"
//           style={{
//             position: 'fixed',
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: 'rgba(0, 0, 0, 0.8)',
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             zIndex: 9999,
//           }}
//           onClick={closeModal}
//         >
//           <div
//             className="modal-content"
//             style={{
//               position: 'relative',
//               width: '80%',
//               maxWidth: '800px',
//               backgroundColor: '#000',
//               borderRadius: '8px',
//               overflow: 'hidden',
//             }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               className="modal-close"
//               onClick={closeModal}
//               style={{
//                 position: 'absolute',
//                 top: '10px',
//                 right: '15px',
//                 background: 'none',
//                 border: 'none',
//                 color: 'white',
//                 fontSize: '24px',
//                 cursor: 'pointer',
//                 zIndex: 10,
//               }}
//             >
//               &times;
//             </button>
//             <div
//               className="video-container"
//               style={{
//                 position: 'relative',
//                 paddingBottom: '56.25%', // 16:9 aspect ratio
//                 height: 0,
//                 overflow: 'hidden',
//               }}
//             >
//               <iframe
//                 src={currentVideoUrl}
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//                 style={{
//                   position: 'absolute',
//                   top: 0,
//                   left: 0,
//                   width: '100%',
//                   height: '100%',
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Footer;

import { useState, useEffect } from "react";
import { Link } from "lucide-react";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // New state for modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");

  const [showScrollTop, setShowScrollTop] = useState(false); // New state for scroll visibility

  // Handle scroll to top functionality
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/footer-section"
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success && result.data) {
          setFooterData(result.data);
        } else {
          throw new Error(result.message || "Failed to fetch footer data");
        }
      } catch (err) {
        console.error("Error fetching footer data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFooterData();
  }, []);

  // Function to convert YouTube URL to embed format
  const convertToEmbedUrl = (url) => {
    if (!url) return "";

    // Extract video ID from different URL formats
    let videoId = "";
    if (url.includes("youtube.com/watch")) {
      videoId = new URL(url).searchParams.get("v");
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1]?.split("?")[0];
    } else if (url.includes("youtube.com/embed/")) {
      videoId = url.split("embed/")[1]?.split("?")[0];
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  // Function to open video modal
  const openVideoModal = (url) => {
    const embedUrl = convertToEmbedUrl(url);
    setCurrentVideoUrl(embedUrl);
    setIsModalOpen(true);
  };

  // Function to close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentVideoUrl("");
  };

  if (loading) {
    return <div className="text-center py-8">Loading footer...</div>;
  }
  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        Error loading footer: {error}
      </div>
    );
  }
  if (!footerData || !footerData.isActive) {
    return null; // Don't render footer if inactive
  }

  const { topSection, middleSection, bottomSection } = footerData;

  return (
    <>
      <div className="footer-area">
        <div className="footer-top-info">
          <div className="container-fluid">
            <div className="row g-0 align-items-center">
              <div className="col-lg-6">
                <div className="footer-image">
                  {/* Modified to open modal instead of new tab */}
                  <button
                    className="popup-youtube"
                    onClick={() => openVideoModal(topSection.videoUrl)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      position: "relative",
                      display: "block",
                      width: "100%",
                    }}
                  >
                    <img
                      src={topSection.imageUrl}
                      alt="footer visual"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "auto",
                      }}
                    />
                    {/* Play icon overlay */}
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "60px",
                        height: "60px",
                        backgroundColor: "rgba(255, 255, 255, 0.8)",
                        borderRadius: "50%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{
                          width: "24px",
                          height: "24px",
                          color: "#ff0000",
                          marginLeft: "3px", // Offset to center the play icon
                        }}
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </button>
                  <span id="tooltip">{topSection.tooltipText}</span>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="content ft-shape">
                  <div className="logo">
                    <h2>{topSection.logoText}</h2>
                  </div>
                  <p>{topSection.description}</p>
                  <ul>
                    {topSection.socialLinks.map(
                      (link, index) =>
                        link.isActive && (
                          <li key={index}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <i className={`bx bxl-${link.platform}`} />
                            </a>
                          </li>
                        )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-widget-info ptb-100">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-sm-12 col-md-12">
                <div className="subscribe-area">
                  <img
                    src={middleSection.logoUrl}
                    alt="Company Logo"
                    width={250}
                  />
                  <p>{middleSection.description}</p>
                </div>
              </div>
              <div className="col-lg-3 col-sm-6 col-md-4">
                <div className="footer-widget">
                  <h4>Quick Links</h4>
                  <ul>
                    {middleSection.quickLinks.map(
                      (link, index) =>
                        link.isActive && (
                          <li key={index}>
                            <a href={link.url}>{link.text}</a>
                          </li>
                        )
                    )}
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-sm-6 col-md-4">
                <div className="footer-widget">
                  <h4>Contact</h4>
                  <span>{middleSection.contactInfo.address}</span>
                  <a
                    className="ft-mail"
                    href={`mailto:${middleSection.contactInfo.email}`}
                  >
                    {middleSection.contactInfo.email}
                  </a>
                  <a
                    className="ft-number"
                    href={`tel:${middleSection.contactInfo.phone}`}
                  >
                    {middleSection.contactInfo.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="copy-right-area">
          <div className="container">
            <div className="row">
              <div className="col-xl-4 col-lg-5">
                <div className="cpr-left">
                  <p>{bottomSection.copyrightText}</p>
                </div>
              </div>
              <div className="col-xl-8 col-lg-7">
                <div className="cpr-right">
                  <ul>
                    {bottomSection.legalLinks.map(
                      (link, index) =>
                        link.isActive && (
                          <li key={index}>
                            <a href={link.url}>{link.text}</a>
                          </li>
                        )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`go-top ${showScrollTop ? "active" : ""}`}
        onClick={scrollToTop}
        style={{ cursor: "pointer" }}
      >
        <i className="bx bx-up-arrow-alt" />
      </div>

      {/* Video Modal */}
      {isModalOpen && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={closeModal}
        >
          <div
            className="modal-content"
            style={{
              position: "relative",
              width: "80%",
              maxWidth: "800px",
              backgroundColor: "#000",
              borderRadius: "8px",
              overflow: "hidden",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "10px",
                right: "15px",
                background: "none",
                border: "none",
                color: "white",
                fontSize: "24px",
                cursor: "pointer",
                zIndex: 10,
              }}
            >
              &times;
            </button>
            <div
              className="video-container"
              style={{
                position: "relative",
                paddingBottom: "56.25%", // 16:9 aspect ratio
                height: 0,
                overflow: "hidden",
              }}
            >
              <iframe
                src={currentVideoUrl}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
