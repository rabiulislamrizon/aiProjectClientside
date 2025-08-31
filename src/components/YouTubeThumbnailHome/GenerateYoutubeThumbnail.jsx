// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useAuthState } from "react-firebase-hooks/auth";
// import auth from "../../firebase.init";

// const YouTubeThumbnailGenerator = () => {
//   // Base prompt for YouTube thumbnails
//   const BASE_PROMPT =
//     "Generate a highly engaging YouTube thumbnail in 16:9 ratio. Focus on bold, vibrant visuals that instantly grab attention. Use sharp contrast, big readable text, and a clean background that highlights the subject clearly. The design should be optimized for YouTube CTR (Click Through Rate) and look professional, modern, and eye-catching. Include dynamic elements, strong colors, and composition that makes the video stand out in YouTube feeds.";

//   // Niche-specific custom prompts (7-10 per niche)
//   const NICHE_PROMPTS = {
//     gaming: [
//       "Include dynamic gaming elements like controllers, headsets, or game characters. Use high-energy colors like neon blue, green, or red. Add excitement with action-oriented visuals and bold text that highlights the game's title or a key moment. Include '{VIDEO_TITLE}' prominently.",
//       "Feature epic gaming scenes with explosions, battles, or intense gameplay moments. Use dramatic lighting and vibrant colors. Add gaming peripherals like keyboards or mice. Include '{VIDEO_TITLE}' in bold, stylized text.",
//       "Create a thumbnail with a split-screen showing gameplay and a gamer's reaction. Use contrasting colors for each section. Include gaming elements like headsets or controllers. Highlight '{VIDEO_TITLE}' with a gaming font.",
//       "Design a thumbnail with a character or mascot from the game in a dynamic pose. Use thematic colors and backgrounds related to the game genre. Add '{VIDEO_TITLE}' with text effects that match the game's aesthetic.",
//       "Show a before/after comparison of gameplay moments. Use split-screen design with clear labels. Include gaming elements like progress bars or achievement icons. Feature '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a top-down view of a gaming setup with keyboard, mouse, and monitor showing gameplay. Use RGB lighting effects. Include '{VIDEO_TITLE}' as the main text with a tech-inspired font.",
//       "Design a thumbnail with a close-up of a gamer's face wearing a headset, with a screen reflection showing gameplay. Use dramatic lighting. Include '{VIDEO_TITLE}' as a bold headline with a gaming aesthetic.",
//       "Feature a collage of game screenshots arranged in an eye-catching layout. Use vibrant colors and borders. Include '{VIDEO_TITLE}' as the main text with a stylized gaming font."
//     ],
//     vlog: [
//       "Feature a friendly, expressive face with authentic emotions. Use warm, inviting colors and a clean background. Include text that highlights the vlog's main topic or emotion. Add '{VIDEO_TITLE}' as the main headline.",
//       "Show a split-screen with the vlogger and a scenic location. Use natural lighting and vibrant colors. Include lifestyle elements like travel gear or personal items. Feature '{VIDEO_TITLE}' prominently.",
//       "Create a thumbnail with a candid moment showing genuine emotion or reaction. Use warm tones and a clean background. Include personal elements that relate to the vlog's theme. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a collage of vlog highlights arranged in a grid. Use consistent filters and borders. Include '{VIDEO_TITLE}' as the main headline with a friendly, approachable font.",
//       "Feature a vlogger pointing or gesturing towards text or graphics. Use directional elements to guide the eye. Include lifestyle items that represent the vlog's theme. Add '{VIDEO_TITLE}' as the main text.",
//       "Show a before/after transformation related to the vlog's topic. Use split-screen design with clear labels. Include personal elements that show progress. Feature '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a vlogger in an action pose related to the vlog's activity. Use dynamic angles and vibrant colors. Include relevant props or scenery. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a thought bubble or graphic element containing key points. Use clean design with ample white space. Include '{VIDEO_TITLE}' as the main text with a conversational font."
//     ],
//     education: [
//       "Use clean, organized layouts with educational symbols like books, graduation caps, or lightbulbs. Choose professional colors like blue, green, or purple. Include clear, readable text that highlights the learning topic. Feature '{VIDEO_TITLE}' prominently.",
//       "Create a thumbnail with a teacher or expert pointing to a diagram or chart. Use clean backgrounds and professional colors. Include educational symbols like pencils or notebooks. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a split-screen showing a concept and its real-world application. Use contrasting colors for each section. Include educational icons or symbols. Feature '{VIDEO_TITLE}' as the main headline.",
//       "Show a step-by-step process illustrated with simple graphics. Use a clean layout with numbered steps. Include educational elements like blackboards or digital tablets. Add '{VIDEO_TITLE}' as the main text.",
//       "Create a thumbnail with a question mark that transforms into an answer or solution. Use visual metaphor and clean design. Include educational symbols like globes or microscopes. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Feature a before/after comparison showing learning progress. Use split-screen design with clear labels. Include educational elements like certificates or trophies. Add '{VIDEO_TITLE}' as the main headline.",
//       "Design a thumbnail with a mind map or concept diagram related to the topic. Use clean lines and organized layout. Include educational symbols like books or lightbulbs. Feature '{VIDEO_TITLE}' as the main text.",
//       "Show a student or learner achieving a breakthrough moment. Use expressive imagery and warm colors. Include educational elements like diplomas or study materials. Highlight '{VIDEO_TITLE}' as the main text."
//     ],
//     business: [
//       "Feature professional elements like suits, charts, or office settings. Use trustworthy colors like blue, gray, or dark green. Include text that highlights a business tip, strategy, or success metric. Add '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a split-screen showing a problem and its business solution. Use contrasting colors for each section. Include business symbols like graphs or handshakes. Feature '{VIDEO_TITLE}' prominently.",
//       "Design a thumbnail with a professional pointing to growth charts or financial data. Use clean backgrounds and professional colors. Include business elements like briefcases or laptops. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Show a before/after comparison of business results. Use split-screen design with clear metrics. Include business symbols like upward arrows or profit icons. Add '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a collage of business success elements. Use consistent color scheme and borders. Include business symbols like trophies or certificates. Feature '{VIDEO_TITLE}' as the main text.",
//       "Feature a professional in a confident pose with business-related background. Use clean, professional design. Include business elements like cityscapes or office environments. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a roadmap or timeline showing business growth. Use clean lines and organized layout. Include business symbols like gears or targets. Add '{VIDEO_TITLE}' as the main headline.",
//       "Show a team collaboration scene with business professionals. Use warm, trustworthy colors. Include business elements like meeting tables or digital devices. Feature '{VIDEO_TITLE}' as the main text."
//     ],
//     tech: [
//       "Include modern tech elements like gadgets, circuits, or futuristic interfaces. Use sleek colors like black, silver, electric blue, or neon accents. Include text that highlights the tech product name or key feature. Add '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a split-screen showing a tech device and its interface. Use contrasting colors for each section. Include tech elements like code snippets or futuristic backgrounds. Feature '{VIDEO_TITLE}' prominently.",
//       "Design a thumbnail with a close-up of hands using a tech device. Use clean backgrounds with tech-inspired patterns. Include tech elements like circuit boards or digital interfaces. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Show a before/after comparison of tech performance or features. Use split-screen design with clear labels. Include tech elements like speedometers or progress bars. Add '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a tech device in a futuristic environment. Use sleek design with neon accents. Include tech elements like holograms or digital displays. Feature '{VIDEO_TITLE}' as the main text.",
//       "Feature a tech product with exploded view showing internal components. Use clean, technical illustration style. Include tech elements like microchips or wires. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a collage of tech-related icons and symbols. Use consistent color scheme and borders. Include tech elements like robots or AI graphics. Add '{VIDEO_TITLE}' as the main headline.",
//       "Show a person interacting with futuristic tech in an innovative way. Use dynamic angles and vibrant colors. Include tech elements like VR headsets or smart devices. Feature '{VIDEO_TITLE}' as the main text."
//     ],
//     lifestyle: [
//       "Show relatable lifestyle scenes with people enjoying everyday activities. Use warm, inviting colors and natural lighting. Include text that highlights the lifestyle topic or benefit. Add '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a split-screen showing a lifestyle activity and its result. Use contrasting colors for each section. Include lifestyle elements like home decor or personal items. Feature '{VIDEO_TITLE}' prominently.",
//       "Design a thumbnail with a person enjoying a moment of relaxation or happiness. Use warm tones and clean background. Include lifestyle elements like cozy settings or nature scenes. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Show a before/after transformation related to a lifestyle change. Use split-screen design with clear labels. Include lifestyle elements like fitness equipment or home organization. Add '{VIDEO_TITLE}' as the main headline.",
//       "Create a thumbnail with a collage of lifestyle moments arranged in a grid. Use consistent filters and borders. Include lifestyle elements like travel souvenirs or hobby items. Feature '{VIDEO_TITLE}' as the main text.",
//       "Feature a person in a stylish lifestyle setting with relevant props. Use clean, aspirational design. Include lifestyle elements like fashion items or home accessories. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a lifestyle tip or hack illustrated simply. Use clean layout with ample white space. Include lifestyle elements like daily routines or wellness symbols. Add '{VIDEO_TITLE}' as the main text.",
//       "Show a group of people enjoying a lifestyle activity together. Use warm, social colors. Include lifestyle elements like gatherings or shared experiences. Feature '{VIDEO_TITLE}' as the main text."
//     ],
//     cooking: [
//       "Feature delicious, appetizing food images with vibrant colors. Include text that highlights the dish name or key ingredient. Add cooking elements like utensils, ingredients, or chef's hands. Use warm, mouth-watering colors like reds, oranges, and yellows. Include '{VIDEO_TITLE}' prominently.",
//       "Create a thumbnail with a split-screen showing ingredients and the finished dish. Use contrasting colors for each section. Include cooking elements like measuring cups or kitchen tools. Feature '{VIDEO_TITLE}' as the main headline.",
//       "Design a thumbnail with a close-up of hands preparing food. Use warm, appetizing lighting. Include cooking elements like fresh ingredients or spices. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Show a before/after comparison of cooking transformation. Use split-screen design with clear labels. Include cooking elements like pots, pans, or oven scenes. Add '{VIDEO_TITLE}' as the main text.",
//       "Create a thumbnail with a collage of cooking steps arranged in a circle. Use consistent color scheme and borders. Include cooking elements like timers or temperature gauges. Feature '{VIDEO_TITLE}' as the main text.",
//       "Feature a chef presenting a finished dish with pride. Use warm, professional lighting. Include cooking elements like chef's hats or kitchen backgrounds. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a cooking tip or hack illustrated simply. Use clean layout with food-related graphics. Include cooking elements like special techniques or tools. Add '{VIDEO_TITLE}' as the main headline.",
//       "Show a table setting with the finished dish and complementary items. Use warm, inviting colors. Include cooking elements like garnishes or serving utensils. Feature '{VIDEO_TITLE}' as the main text."
//     ],
//     travel: [
//       "Showcase stunning travel destinations with iconic landmarks or landscapes. Use vibrant, inspiring colors that capture the location's essence. Include text that highlights the destination name or travel tip. Add elements that convey adventure and exploration. Feature '{VIDEO_TITLE}' prominently.",
//       "Create a thumbnail with a split-screen showing a travel location and a traveler. Use contrasting colors for each section. Include travel elements like maps or luggage. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a panoramic view of a travel destination. Use vibrant, natural colors. Include travel elements like compasses or binoculars. Add '{VIDEO_TITLE}' as the main headline.",
//       "Show a before/after comparison of a travel experience. Use split-screen design with clear labels. Include travel elements like passports or tickets. Feature '{VIDEO_TITLE}' as the main text.",
//       "Create a thumbnail with a collage of travel moments arranged in a grid. Use consistent filters and borders. Include travel elements like souvenirs or cultural items. Highlight '{VIDEO_TITLE}' as the main text.",
//       "Feature a traveler in an iconic pose at a landmark. Use dynamic angles and vibrant colors. Include travel elements like backpacks or cameras. Add '{VIDEO_TITLE}' as the main text.",
//       "Design a thumbnail with a map highlighting a travel route. Use clean, informative design. Include travel elements like transportation modes or distance markers. Feature '{VIDEO_TITLE}' as the main headline.",
//       "Show a sunset or sunrise scene at a travel destination. Use warm, inspiring colors. Include travel elements like silhouettes or natural landmarks. Highlight '{VIDEO_TITLE}' as the main text."
//     ]
//   };

//   // State management
//   const [user, loadingAuth] = useAuthState(auth);
//   const [loading, setLoading] = useState(true);
//   const [generating, setGenerating] = useState(false);
//   const [enhancingPrompt, setEnhancingPrompt] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // Form state
//   const [videoTitle, setVideoTitle] = useState("");
//   const [niche, setNiche] = useState("business");
//   const [style, setStyle] = useState("professional");
//   const [customPrompt, setCustomPrompt] = useState("");
//   const [enhancedPrompt, setEnhancedPrompt] = useState("");
//   const [isCustomPromptEdited, setIsCustomPromptEdited] = useState(false);

//   // User data
//   const [credits, setCredits] = useState(0);

//   // Generated thumbnails - now an array for two variations
//   const [generatedThumbnails, setGeneratedThumbnails] = useState([]);

//   // Fixed API key - using a working Gemini API key directly
//   const GEMINI_API_KEY = "AIzaSyAl8Ptq2n-WjdQOiSIWtVMiGQ98KhVpPdw"; // Replace with your actual API key

//   // Get random prompt for niche
//   const getRandomPromptForNiche = (nicheValue) => {
//     const prompts = NICHE_PROMPTS[nicheValue] || NICHE_PROMPTS.business;
//     return prompts[Math.floor(Math.random() * prompts.length)];
//   };

//   // Initialize custom prompt with video title
//   const initializeCustomPrompt = (nicheValue, title) => {
//     const basePrompt = getRandomPromptForNiche(nicheValue);
//     return basePrompt.replace(/{VIDEO_TITLE}/g, title || "Your Video Title");
//   };

//   // Fetch user data when user is authenticated
//   useEffect(() => {
//     const fetchData = async () => {
//       if (loadingAuth) return; // Wait for auth state to load
//       if (!user) {
//         setError("User not logged in");
//         setLoading(false);
//         return;
//       }
//       try {
//         // Fetch user data including credits
//         const userResponse = await axios.get(
//           `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/users`,
//           {
//             params: { userEmail: user.email },
//           }
//         );
//         if (userResponse.data && userResponse.data.length > 0) {
//           const userData = userResponse.data[0];
//           setCredits(userData.currentBalance);
//         } else {
//           setError("User data not found");
//         }
//       } catch (err) {
//         console.error("Error fetching data:", err);
//         setError("Failed to load data");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [user, loadingAuth]);

//   // Update custom prompt when niche or video title changes (if not edited by user)
//   useEffect(() => {
//     if (!isCustomPromptEdited) {
//       setCustomPrompt(initializeCustomPrompt(niche, videoTitle));
//     }
//   }, [niche, videoTitle, isCustomPromptEdited]);

//   // Initialize custom prompt on component mount
//   useEffect(() => {
//     setCustomPrompt(initializeCustomPrompt(niche, videoTitle));
//   }, []);

//   // Construct the AI prompt - always includes the base prompt
//   const constructPrompt = (variation = 1) => {
//     const base = `${BASE_PROMPT} Style: ${style}. Content niche: ${niche}. Large, bold text displaying: '${videoTitle}'. ${
//       enhancedPrompt || customPrompt
//     }`;
//     // Add variation instructions for the second thumbnail
//     if (variation === 2) {
//       return `${base} Create a different variation with alternative colors, layout, and visual elements while maintaining the same subject and text.`;
//     }
//     return base;
//   };

//   // Enhance the prompt using gemini-2.5-flash-lite model
//   const enhancePrompt = async () => {
//     if (!customPrompt.trim()) {
//       setError("Please enter a custom prompt to enhance");
//       return;
//     }
//     setEnhancingPrompt(true);
//     setError("");
//     setSuccess("");
//     try {
//       const MODEL_ID = "gemini-2.5-flash-lite";
//       const GENERATE_CONTENT_API = "generateContent";
//       const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:${GENERATE_CONTENT_API}?key=${GEMINI_API_KEY}`;

//       // Enhancement prompt that includes the base YouTube thumbnail requirements
//       const enhancePromptText = `Enhance this YouTube thumbnail prompt for better results: "${customPrompt}".
//       Make it more descriptive and effective for generating high CTR thumbnails.
//       The enhanced prompt should focus on: ${BASE_PROMPT}`;

//       const requestBody = {
//         contents: [
//           {
//             role: "user",
//             parts: [
//               {
//                 text: enhancePromptText,
//               },
//             ],
//           },
//         ],
//         generationConfig: {
//           thinkingConfig: {
//             thinkingBudget: 0,
//           },
//         },
//       };

//       const response = await fetch(API_URL, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestBody),
//       });

//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`API Error: ${response.status} - ${errorText}`);
//       }

//       const data = await response.json();
//       if (
//         data.candidates &&
//         data.candidates.length > 0 &&
//         data.candidates[0].content
//       ) {
//         const enhancedText = data.candidates[0].content.parts[0].text;
//         setEnhancedPrompt(enhancedText);
//         setSuccess("Prompt enhanced successfully!");
//       } else {
//         throw new Error("No enhancement received from API");
//       }
//     } catch (err) {
//       console.error("Error enhancing prompt:", err);
//       setError(`Error enhancing prompt: ${err.message}`);
//     } finally {
//       setEnhancingPrompt(false);
//     }
//   };

//   // Generate a single thumbnail
//   const generateSingleThumbnail = async (prompt) => {
//     const MODEL_ID = "gemini-2.0-flash-exp-image-generation";
//     const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent?key=${GEMINI_API_KEY}`;

//     const response = await fetch(API_URL, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         contents: [
//           {
//             role: "user",
//             parts: [
//               {
//                 text: prompt,
//               },
//             ],
//           },
//         ],
//         generationConfig: {
//           responseModalities: ["IMAGE", "TEXT"],
//         },
//       }),
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       throw new Error(`API Error: ${response.status} - ${errorText}`);
//     }

//     const data = await response.json();

//     // Process the response to get the image
//     let thumbnailData = null;
//     if (data.candidates && data.candidates.length > 0) {
//       for (const candidate of data.candidates) {
//         if (candidate.content && candidate.content.parts) {
//           for (const part of candidate.content.parts) {
//             if (part.inlineData) {
//               thumbnailData = {
//                 dataUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
//                 mimeType: part.inlineData.mimeType,
//                 prompt: prompt,
//                 timestamp: new Date().toISOString(),
//               };
//               break;
//             }
//           }
//         }
//         if (thumbnailData) break;
//       }
//     }

//     if (!thumbnailData) {
//       console.log("Full API response:", JSON.stringify(data, null, 2));
//       throw new Error("No image was generated from the API response");
//     }

//     return thumbnailData;
//   };

//   // Generate two thumbnails
//   const generateThumbnails = async () => {
//     if (!videoTitle.trim()) {
//       setError("Video title is required");
//       return;
//     }
//     if (credits < 2) {
//       setError(
//         "Insufficient credits. You need at least 1 credits to generate two thumbnails."
//       );
//       return;
//     }

//     setGenerating(true);
//     setError("");
//     setSuccess("");
//     setGeneratedThumbnails([]); // Clear previous thumbnails

//     try {
//       // Deduct 1 credits
//       const deductResponse = await axios.post(
//         `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/deduct-credit`,
//         {
//           userEmail: user.email,
//           amount: 1,
//         }
//       );

//       if (!deductResponse.data.success) {
//         throw new Error("Failed to deduct credits");
//       }

//       // Update credits locally
//       setCredits((prev) => prev - 1);

//       // Generate first thumbnail
//       const prompt1 = constructPrompt(1);
//       const thumbnail1 = await generateSingleThumbnail(prompt1);

//       // Generate second thumbnail with variation
//       const prompt2 = constructPrompt(2);
//       const thumbnail2 = await generateSingleThumbnail(prompt2);

//       // Update state with both thumbnails
//       setGeneratedThumbnails([thumbnail1, thumbnail2]);
//       setSuccess("Thumbnails generated successfully!");
//     } catch (err) {
//       console.error("Error generating thumbnails:", err);
//       setError(`Error: ${err.message}`);

//       // Refund credits on failure
//       try {
//         await axios.post(
//           `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/refund-credit`,
//           {
//             userEmail: user.email,
//             amount: 1,
//           }
//         );
//         setCredits((prev) => prev + 1);
//       } catch (refundErr) {
//         console.error("Error refunding credits:", refundErr);
//       }
//     } finally {
//       setGenerating(false);
//     }
//   };

//   // Download a specific thumbnail
//   const downloadThumbnail = (index) => {
//     if (!generatedThumbnails[index]) return;

//     const link = document.createElement("a");
//     link.href = generatedThumbnails[index].dataUrl;
//     link.download = `youtube-thumbnail-${
//       index + 1
//     }-${new Date().getTime()}.png`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   // Buy more credits
//   const buyMoreCredits = () => {
//     // This would typically open a payment modal or redirect to a payment page
//     alert("Redirecting to payment page...");
//   };

//   // Reset form
//   const resetForm = () => {
//     setVideoTitle("");
//     setNiche("gaming");
//     setStyle("minimal");
//     setCustomPrompt(initializeCustomPrompt("gaming", ""));
//     setEnhancedPrompt("");
//     setIsCustomPromptEdited(false);
//     setGeneratedThumbnails([]);
//     setError("");
//     setSuccess("");
//   };

//   if (loadingAuth || loading) {
//     return <div className="loading-container">Loading...</div>;
//   }

//   if (!user) {
//     return (
//       <div className="auth-container">
//         <h2>Please log in to use the Thumbnail Generator</h2>
//         <button onClick={() => (window.location.href = "/login")}>
//           Go to Login
//         </button>
//         <style jsx>{`
//           .auth-container {
//             display: flex;
//             flex-direction: column;
//             align-items: center;
//             justify-content: center;
//             height: 100vh;
//             text-align: center;
//           }
//           button {
//             margin-top: 20px;
//             padding: 10px 20px;
//             background-color: #4285f4;
//             color: white;
//             border: none;
//             border-radius: 4px;
//             cursor: pointer;
//             font-size: 16px;
//           }
//         `}</style>
//       </div>
//     );
//   }

//   return (
//     <div className="youtube-thumbnail-generator">
//       <div className="header">
//         <h1 className="text-white">YouTube Thumbnail Generator</h1>
//         <div className="credits-display text-white">
//           <span>Credits: {credits}</span>
//           {credits < 5 && (
//             <button className="buy-credits-btn" onClick={buyMoreCredits}>
//               Buy More
//             </button>
//           )}
//         </div>
//       </div>

//       {error && <div className="error-message">{error}</div>}
//       {success && <div className="success-message">{success}</div>}

//       <div className="main-content">
//         {/* Form Section */}
//         <div className="form-section">
//           <div className="form-group">
//             <label htmlFor="videoTitle">Video Title *</label>
//             <input
//               id="videoTitle"
//               type="text"
//               value={videoTitle}
//               onChange={(e) => setVideoTitle(e.target.value)}
//               placeholder="Enter your video title"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="niche">Niche</label>
//             <select
//               id="niche"
//               value={niche}
//               onChange={(e) => setNiche(e.target.value)}
//             >
//               <option value="gaming">Gaming</option>
//               <option value="vlog">Vlog</option>
//               <option value="education">Education</option>
//               <option value="business">Business</option>
//               <option value="tech">Tech</option>
//               <option value="lifestyle">Lifestyle</option>
//               <option value="cooking">Cooking</option>
//               <option value="travel">Travel</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label htmlFor="style">Style</label>
//             <select
//               id="style"
//               value={style}
//               onChange={(e) => setStyle(e.target.value)}
//             >
//               <option value="minimal">Minimal</option>
//               <option value="bold">Bold</option>
//               <option value="colorful">Colorful</option>
//               <option value="professional">Professional</option>
//               <option value="playful">Playful</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label htmlFor="customPrompt">Custom Prompt</label>
//             <textarea
//               id="customPrompt"
//               value={customPrompt}
//               onChange={(e) => {
//                 setCustomPrompt(e.target.value);
//                 setIsCustomPromptEdited(true);
//               }}
//               placeholder="Add any specific instructions for the AI..."
//               rows={3}
//             />
//             <button
//               type="button"
//               className="enhance-btn"
//               onClick={enhancePrompt}
//               disabled={enhancingPrompt || !customPrompt.trim()}
//             >
//               {enhancingPrompt ? (
//                 <>
//                   <span className="loading-spinner"></span>
//                   <span>AI is enhancing your prompt...</span>
//                 </>
//               ) : (
//                 "Enhance Prompt"
//               )}
//             </button>
//           </div>

//           {enhancedPrompt && (
//             <div className="form-group">
//               <label htmlFor="enhancedPrompt">Enhanced Prompt</label>
//               <textarea
//                 id="enhancedPrompt"
//                 value={enhancedPrompt}
//                 onChange={(e) => setEnhancedPrompt(e.target.value)}
//                 rows={3}
//               />
//             </div>
//           )}

//           <div className="form-actions">
//             <button
//               type="button"
//               className="generate-btn"
//               onClick={generateThumbnails}
//               disabled={generating || !videoTitle.trim() || credits < 2}
//             >
//               {generating ? (
//                 <>
//                   <span className="loading-spinner"></span> Generating...
//                 </>
//               ) : (
//                 "Generate Thumbnails"
//               )}
//             </button>
//             <button type="button" className="reset-btn" onClick={resetForm}>
//               Reset
//             </button>
//           </div>
//         </div>

//         {/* Preview Section */}
//         <div className="preview-section">
//           <h2>Preview</h2>
//           <div className="preview-container">
//             {generating ? (
//               <div className="preview-loading">
//                 <div className="ai-generating-animation">
//                   <div className="ai-icon">
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
//                       <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
//                     </svg>
//                   </div>
//                   <div className="ai-text">
//                     <p>AI is generating your thumbnails...</p>
//                     <div className="ai-dots">
//                       <span></span>
//                       <span></span>
//                       <span></span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : generatedThumbnails.length > 0 ? (
//               <div className="generated-thumbnails">
//                 {generatedThumbnails.map((thumb, index) => (
//                   <div key={index} className="thumbnail-item">
//                     <img
//                       src={thumb.dataUrl}
//                       alt={`Generated thumbnail ${index + 1}`}
//                       className="thumbnail-image"
//                     />
//                     <button
//                       className="download-btn"
//                       onClick={() => downloadThumbnail(index)}
//                     >
//                       Download Thumbnail {index + 1}
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="preview-placeholder">
//                 <p>Your generated thumbnails will appear here</p>
//                 <div className="thumbnail-frame">
//                   <div className="thumbnail-content">
//                     <div className="thumbnail-title">
//                       {videoTitle || "Video Title"}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .youtube-thumbnail-generator {
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 20px;
//           font-family: Arial, sans-serif;
//         }

//         .header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 20px;
//         }

//         .credits-display {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .buy-credits-btn {
//           background-color: #4285f4;
//           color: white;
//           border: none;
//           padding: 5px 10px;
//           border-radius: 4px;
//           cursor: pointer;
//         }

//         .error-message {
//           color: #d32f2f;
//           background-color: #ffebee;
//           padding: 10px;
//           border-radius: 4px;
//           margin-bottom: 15px;
//         }

//         .success-message {
//           color: #388e3c;
//           background-color: #e8f5e9;
//           padding: 10px;
//           border-radius: 4px;
//           margin-bottom: 15px;
//         }

//         .main-content {
//           display: flex;
//           gap: 30px;
//           margin-bottom: 40px;
//         }

//         .form-section {
//           flex: 1;
//           background-color: #f9f9f9;
//           padding: 20px;
//           border-radius: 8px;
//         }

//         .form-group {
//           margin-bottom: 15px;
//         }

//         label {
//           display: block;
//           margin-bottom: 5px;
//           font-weight: bold;
//         }

//         input[type="text"],
//         select,
//         textarea {
//           width: 100%;
//           padding: 8px;
//           border: 1px solid #ddd;
//           border-radius: 4px;
//           box-sizing: border-box;
//         }

//         .enhance-btn {
//           background-color: #fbbc05;
//           color: #333;
//           border: none;
//           padding: 8px 12px;
//           border-radius: 4px;
//           cursor: pointer;
//           margin-top: 8px;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }

//         .enhance-btn:disabled {
//           background-color: #ccc;
//           cursor: not-allowed;
//         }

//         .form-actions {
//           display: flex;
//           gap: 10px;
//           margin-top: 20px;
//         }

//         .generate-btn,
//         .reset-btn {
//           padding: 10px 15px;
//           border: none;
//           border-radius: 4px;
//           cursor: pointer;
//           font-weight: bold;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .generate-btn {
//           background-color: #ea4335;
//           color: white;
//           flex: 1;
//         }

//         .generate-btn:disabled {
//           background-color: #ccc;
//           cursor: not-allowed;
//         }

//         .reset-btn {
//           background-color: #f1f1f1;
//           color: #333;
//         }

//         .loading-spinner {
//           display: inline-block;
//           width: 16px;
//           height: 16px;
//           border: 2px solid rgba(255, 255, 255, 0.3);
//           border-radius: 50%;
//           border-top-color: white;
//           animation: spin 1s ease-in-out infinite;
//         }

//         @keyframes spin {
//           to { transform: rotate(360deg); }
//         }

//         .preview-section {
//           flex: 1;
//           background-color: #f9f9f9;
//           padding: 20px;
//           border-radius: 8px;
//         }

//         .preview-container {
//           margin-bottom: 20px;
//         }

//         .generated-thumbnails {
//           display: flex;
//           flex-direction: column;
//           gap: 20px;
//         }

//         .thumbnail-item {
//           text-align: center;
//         }

//         .thumbnail-image {
//           max-width: 100%;
//           border-radius: 4px;
//           margin-bottom: 10px;
//         }

//         .download-btn {
//           background-color: #34a853;
//           color: white;
//           border: none;
//           padding: 8px 15px;
//           border-radius: 4px;
//           cursor: pointer;
//         }

//         .preview-placeholder {
//           text-align: center;
//           padding: 20px;
//         }

//         .thumbnail-frame {
//           width: 100%;
//           aspect-ratio: 16/9;
//           background-color: #333;
//           border-radius: 4px;
//           margin-top: 15px;
//           position: relative;
//           overflow: hidden;
//         }

//         .thumbnail-content {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           color: white;
//           padding: 20px;
//           box-sizing: border-box;
//         }

//         .thumbnail-title {
//           font-size: 24px;
//           font-weight: bold;
//           text-align: center;
//           color: #ff0000;
//           text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
//         }

//         .preview-info {
//           margin-top: 20px;
//         }

//         .prompt-preview {
//           background-color: #e0e0e0;
//           padding: 10px;
//           border-radius: 4px;
//           font-size: 14px;
//           max-height: 150px;
//           overflow-y: auto;
//           word-wrap: break-word;
//         }

//         .loading-container {
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           height: 100vh;
//           font-size: 24px;
//         }

//         .preview-loading {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           padding: 40px 20px;
//           text-align: center;
//         }

//         .ai-generating-animation {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 20px;
//         }

//         .ai-icon {
//           width: 80px;
//           height: 80px;
//           background: linear-gradient(135deg, #4285f4, #34a853);
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           animation: pulse 2s infinite;
//         }

//         .ai-icon svg {
//           color: white;
//           width: 48px;
//           height: 48px;
//         }

//         @keyframes pulse {
//           0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(66, 133, 244, 0.7); }
//           70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(66, 133, 244, 0); }
//           100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(66, 133, 244, 0); }
//         }

//         .ai-text {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 10px;
//         }

//         .ai-text p {
//           font-size: 18px;
//           font-weight: 500;
//           color: #333;
//         }

//         .ai-dots {
//           display: flex;
//           gap: 4px;
//         }

//         .ai-dots span {
//           width: 8px;
//           height: 8px;
//           border-radius: 50%;
//           background-color: #4285f4;
//           animation: bounce 1.4s infinite ease-in-out both;
//         }

//         .ai-dots span:nth-child(1) {
//           animation-delay: -0.32s;
//         }

//         .ai-dots span:nth-child(2) {
//           animation-delay: -0.16s;
//         }

//         @keyframes bounce {
//           0%, 80%, 100% {
//             transform: scale(0);
//           } 40% {
//             transform: scale(1.0);
//           }
//         }

//         @media (max-width: 768px) {
//           .main-content {
//             flex-direction: column;
//           }

//           .youtube-thumbnail-generator {
//             padding: 10px;
//           }

//           .header {
//             flex-direction: column;
//             align-items: flex-start;
//             gap: 10px;
//           }

//           .ai-generating-animation {
//             padding: 20px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default YouTubeThumbnailGenerator;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuthState } from "react-firebase-hooks/auth";
import auth from "../../firebase.init";

const YouTubeThumbnailGenerator = () => {
  // Base prompt for YouTube thumbnails
  const BASE_PROMPT =
    "Generate a highly engaging YouTube thumbnail in 16:9 ratio. Focus on bold, vibrant visuals that instantly grab attention. Use sharp contrast, big readable text, and a clean background that highlights the subject clearly. The design should be optimized for YouTube CTR (Click Through Rate) and look professional, modern, and eye-catching. Include dynamic elements, strong colors, and composition that makes the video stand out in YouTube feeds.";

  // Niche-specific custom prompts (7-10 per niche)
  const NICHE_PROMPTS = {
    gaming: [
      "Include dynamic gaming elements like controllers, headsets, or game characters. Use high-energy colors like neon blue, green, or red. Add excitement with action-oriented visuals and bold text that highlights the game's title or a key moment. Include '{VIDEO_TITLE}' prominently.",
      "Feature epic gaming scenes with explosions, battles, or intense gameplay moments. Use dramatic lighting and vibrant colors. Add gaming peripherals like keyboards or mice. Include '{VIDEO_TITLE}' in bold, stylized text.",
      "Create a thumbnail with a split-screen showing gameplay and a gamer's reaction. Use contrasting colors for each section. Include gaming elements like headsets or controllers. Highlight '{VIDEO_TITLE}' with a gaming font.",
      "Design a thumbnail with a character or mascot from the game in a dynamic pose. Use thematic colors and backgrounds related to the game genre. Add '{VIDEO_TITLE}' with text effects that match the game's aesthetic.",
      "Show a before/after comparison of gameplay moments. Use split-screen design with clear labels. Include gaming elements like progress bars or achievement icons. Feature '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a top-down view of a gaming setup with keyboard, mouse, and monitor showing gameplay. Use RGB lighting effects. Include '{VIDEO_TITLE}' as the main text with a tech-inspired font.",
      "Design a thumbnail with a close-up of a gamer's face wearing a headset, with a screen reflection showing gameplay. Use dramatic lighting. Include '{VIDEO_TITLE}' as a bold headline with a gaming aesthetic.",
      "Feature a collage of game screenshots arranged in an eye-catching layout. Use vibrant colors and borders. Include '{VIDEO_TITLE}' as the main text with a stylized gaming font.",
    ],
    vlog: [
      "Feature a friendly, expressive face with authentic emotions. Use warm, inviting colors and a clean background. Include text that highlights the vlog's main topic or emotion. Add '{VIDEO_TITLE}' as the main headline.",
      "Show a split-screen with the vlogger and a scenic location. Use natural lighting and vibrant colors. Include lifestyle elements like travel gear or personal items. Feature '{VIDEO_TITLE}' prominently.",
      "Create a thumbnail with a candid moment showing genuine emotion or reaction. Use warm tones and a clean background. Include personal elements that relate to the vlog's theme. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a collage of vlog highlights arranged in a grid. Use consistent filters and borders. Include '{VIDEO_TITLE}' as the main headline with a friendly, approachable font.",
      "Feature a vlogger pointing or gesturing towards text or graphics. Use directional elements to guide the eye. Include lifestyle items that represent the vlog's theme. Add '{VIDEO_TITLE}' as the main text.",
      "Show a before/after transformation related to the vlog's topic. Use split-screen design with clear labels. Include personal elements that show progress. Feature '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a vlogger in an action pose related to the vlog's activity. Use dynamic angles and vibrant colors. Include relevant props or scenery. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a thought bubble or graphic element containing key points. Use clean design with ample white space. Include '{VIDEO_TITLE}' as the main text with a conversational font.",
    ],
    education: [
      "Use clean, organized layouts with educational symbols like books, graduation caps, or lightbulbs. Choose professional colors like blue, green, or purple. Include clear, readable text that highlights the learning topic. Feature '{VIDEO_TITLE}' prominently.",
      "Create a thumbnail with a teacher or expert pointing to a diagram or chart. Use clean backgrounds and professional colors. Include educational symbols like pencils or notebooks. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a split-screen showing a concept and its real-world application. Use contrasting colors for each section. Include educational icons or symbols. Feature '{VIDEO_TITLE}' as the main headline.",
      "Show a step-by-step process illustrated with simple graphics. Use a clean layout with numbered steps. Include educational elements like blackboards or digital tablets. Add '{VIDEO_TITLE}' as the main text.",
      "Create a thumbnail with a question mark that transforms into an answer or solution. Use visual metaphor and clean design. Include educational symbols like globes or microscopes. Highlight '{VIDEO_TITLE}' as the main text.",
      "Feature a before/after comparison showing learning progress. Use split-screen design with clear labels. Include educational elements like certificates or trophies. Add '{VIDEO_TITLE}' as the main headline.",
      "Design a thumbnail with a mind map or concept diagram related to the topic. Use clean lines and organized layout. Include educational symbols like books or lightbulbs. Feature '{VIDEO_TITLE}' as the main text.",
      "Show a student or learner achieving a breakthrough moment. Use expressive imagery and warm colors. Include educational elements like diplomas or study materials. Highlight '{VIDEO_TITLE}' as the main text.",
    ],
    business: [
      "Feature professional elements like suits, charts, or office settings. Use trustworthy colors like blue, gray, or dark green. Include text that highlights a business tip, strategy, or success metric. Add '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a split-screen showing a problem and its business solution. Use contrasting colors for each section. Include business symbols like graphs or handshakes. Feature '{VIDEO_TITLE}' prominently.",
      "Design a thumbnail with a professional pointing to growth charts or financial data. Use clean backgrounds and professional colors. Include business elements like briefcases or laptops. Highlight '{VIDEO_TITLE}' as the main text.",
      "Show a before/after comparison of business results. Use split-screen design with clear metrics. Include business symbols like upward arrows or profit icons. Add '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a collage of business success elements. Use consistent color scheme and borders. Include business symbols like trophies or certificates. Feature '{VIDEO_TITLE}' as the main text.",
      "Feature a professional in a confident pose with business-related background. Use clean, professional design. Include business elements like cityscapes or office environments. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a roadmap or timeline showing business growth. Use clean lines and organized layout. Include business symbols like gears or targets. Add '{VIDEO_TITLE}' as the main headline.",
      "Show a team collaboration scene with business professionals. Use warm, trustworthy colors. Include business elements like meeting tables or digital devices. Feature '{VIDEO_TITLE}' as the main text.",
    ],
    tech: [
      "Include modern tech elements like gadgets, circuits, or futuristic interfaces. Use sleek colors like black, silver, electric blue, or neon accents. Include text that highlights the tech product name or key feature. Add '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a split-screen showing a tech device and its interface. Use contrasting colors for each section. Include tech elements like code snippets or futuristic backgrounds. Feature '{VIDEO_TITLE}' prominently.",
      "Design a thumbnail with a close-up of hands using a tech device. Use clean backgrounds with tech-inspired patterns. Include tech elements like circuit boards or digital interfaces. Highlight '{VIDEO_TITLE}' as the main text.",
      "Show a before/after comparison of tech performance or features. Use split-screen design with clear labels. Include tech elements like speedometers or progress bars. Add '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a tech device in a futuristic environment. Use sleek design with neon accents. Include tech elements like holograms or digital displays. Feature '{VIDEO_TITLE}' as the main text.",
      "Feature a tech product with exploded view showing internal components. Use clean, technical illustration style. Include tech elements like microchips or wires. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a collage of tech-related icons and symbols. Use consistent color scheme and borders. Include tech elements like robots or AI graphics. Add '{VIDEO_TITLE}' as the main headline.",
      "Show a person interacting with futuristic tech in an innovative way. Use dynamic angles and vibrant colors. Include tech elements like VR headsets or smart devices. Feature '{VIDEO_TITLE}' as the main text.",
    ],
    lifestyle: [
      "Show relatable lifestyle scenes with people enjoying everyday activities. Use warm, inviting colors and natural lighting. Include text that highlights the lifestyle topic or benefit. Add '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a split-screen showing a lifestyle activity and its result. Use contrasting colors for each section. Include lifestyle elements like home decor or personal items. Feature '{VIDEO_TITLE}' prominently.",
      "Design a thumbnail with a person enjoying a moment of relaxation or happiness. Use warm tones and clean background. Include lifestyle elements like cozy settings or nature scenes. Highlight '{VIDEO_TITLE}' as the main text.",
      "Show a before/after transformation related to a lifestyle change. Use split-screen design with clear labels. Include lifestyle elements like fitness equipment or home organization. Add '{VIDEO_TITLE}' as the main headline.",
      "Create a thumbnail with a collage of lifestyle moments arranged in a grid. Use consistent filters and borders. Include lifestyle elements like travel souvenirs or hobby items. Feature '{VIDEO_TITLE}' as the main text.",
      "Feature a person in a stylish lifestyle setting with relevant props. Use clean, aspirational design. Include lifestyle elements like fashion items or home accessories. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a lifestyle tip or hack illustrated simply. Use clean layout with ample white space. Include lifestyle elements like daily routines or wellness symbols. Add '{VIDEO_TITLE}' as the main text.",
      "Show a group of people enjoying a lifestyle activity together. Use warm, social colors. Include lifestyle elements like gatherings or shared experiences. Feature '{VIDEO_TITLE}' as the main text.",
    ],
    cooking: [
      "Feature delicious, appetizing food images with vibrant colors. Include text that highlights the dish name or key ingredient. Add cooking elements like utensils, ingredients, or chef's hands. Use warm, mouth-watering colors like reds, oranges, and yellows. Include '{VIDEO_TITLE}' prominently.",
      "Create a thumbnail with a split-screen showing ingredients and the finished dish. Use contrasting colors for each section. Include cooking elements like measuring cups or kitchen tools. Feature '{VIDEO_TITLE}' as the main headline.",
      "Design a thumbnail with a close-up of hands preparing food. Use warm, appetizing lighting. Include cooking elements like fresh ingredients or spices. Highlight '{VIDEO_TITLE}' as the main text.",
      "Show a before/after comparison of cooking transformation. Use split-screen design with clear labels. Include cooking elements like pots, pans, or oven scenes. Add '{VIDEO_TITLE}' as the main text.",
      "Create a thumbnail with a collage of cooking steps arranged in a circle. Use consistent color scheme and borders. Include cooking elements like timers or temperature gauges. Feature '{VIDEO_TITLE}' as the main text.",
      "Feature a chef presenting a finished dish with pride. Use warm, professional lighting. Include cooking elements like chef's hats or kitchen backgrounds. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a cooking tip or hack illustrated simply. Use clean layout with food-related graphics. Include cooking elements like special techniques or tools. Add '{VIDEO_TITLE}' as the main headline.",
      "Show a table setting with the finished dish and complementary items. Use warm, inviting colors. Include cooking elements like garnishes or serving utensils. Feature '{VIDEO_TITLE}' as the main text.",
    ],
    travel: [
      "Showcase stunning travel destinations with iconic landmarks or landscapes. Use vibrant, inspiring colors that capture the location's essence. Include text that highlights the destination name or travel tip. Add elements that convey adventure and exploration. Feature '{VIDEO_TITLE}' prominently.",
      "Create a thumbnail with a split-screen showing a travel location and a traveler. Use contrasting colors for each section. Include travel elements like maps or luggage. Highlight '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a panoramic view of a travel destination. Use vibrant, natural colors. Include travel elements like compasses or binoculars. Add '{VIDEO_TITLE}' as the main headline.",
      "Show a before/after comparison of a travel experience. Use split-screen design with clear labels. Include travel elements like passports or tickets. Feature '{VIDEO_TITLE}' as the main text.",
      "Create a thumbnail with a collage of travel moments arranged in a grid. Use consistent filters and borders. Include travel elements like souvenirs or cultural items. Highlight '{VIDEO_TITLE}' as the main text.",
      "Feature a traveler in an iconic pose at a landmark. Use dynamic angles and vibrant colors. Include travel elements like backpacks or cameras. Add '{VIDEO_TITLE}' as the main text.",
      "Design a thumbnail with a map highlighting a travel route. Use clean, informative design. Include travel elements like transportation modes or distance markers. Feature '{VIDEO_TITLE}' as the main headline.",
      "Show a sunset or sunrise scene at a travel destination. Use warm, inspiring colors. Include travel elements like silhouettes or natural landmarks. Highlight '{VIDEO_TITLE}' as the main text.",
    ],
  };

  // State management
  const [user, loadingAuth] = useAuthState(auth);
  const [loading, setLoading] = useState(true);
  const [loadingKeys, setLoadingKeys] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [enhancingPrompt, setEnhancingPrompt] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form state
  const [videoTitle, setVideoTitle] = useState("");
  const [niche, setNiche] = useState("business");
  const [style, setStyle] = useState("professional");
  const [customPrompt, setCustomPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [isCustomPromptEdited, setIsCustomPromptEdited] = useState(false);

  // User data
  const [credits, setCredits] = useState(0);

  // Generated thumbnails - now an array for two variations
  const [generatedThumbnails, setGeneratedThumbnails] = useState([]);

  // API keys state
  const [apiKeys, setApiKeys] = useState([]);

  // Get random prompt for niche
  const getRandomPromptForNiche = (nicheValue) => {
    const prompts = NICHE_PROMPTS[nicheValue] || NICHE_PROMPTS.business;
    return prompts[Math.floor(Math.random() * prompts.length)];
  };

  // Initialize custom prompt with video title
  const initializeCustomPrompt = (nicheValue, title) => {
    const basePrompt = getRandomPromptForNiche(nicheValue);
    return basePrompt.replace(/{VIDEO_TITLE}/g, title || "Your Video Title");
  };

  // Fetch API keys from endpoint
  const fetchApiKeys = async () => {
    try {
      const response = await axios.get(
        `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/gemini-keys`
      );

      if (response.data && response.data.success && response.data.data) {
        // Extract API keys from the response - FIXED: using "key" field instead of "apiKey"
        const keys = response.data.data.map((keyObj) => keyObj.key);
        setApiKeys(keys);

        if (keys.length === 0) {
          setError("No API keys available. Please contact administrator.");
        }
      } else {
        setError("Failed to load API keys");
      }
    } catch (err) {
      console.error("Error fetching API keys:", err);
      setError("Error loading API keys");
    } finally {
      setLoadingKeys(false);
    }
  };

  // Get random API key
  const getRandomApiKey = () => {
    if (apiKeys.length === 0) {
      throw new Error("No API keys available");
    }
    return apiKeys[Math.floor(Math.random() * apiKeys.length)];
  };

  // Fetch user data and API keys when user is authenticated
  useEffect(() => {
    const fetchData = async () => {
      if (loadingAuth) return; // Wait for auth state to load
      if (!user) {
        setError("User not logged in");
        setLoading(false);
        setLoadingKeys(false);
        return;
      }

      try {
        // Fetch API keys
        await fetchApiKeys();

        // Fetch user data including credits
        const userResponse = await axios.get(
          `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/users`,
          {
            params: { userEmail: user.email },
          }
        );

        if (userResponse.data && userResponse.data.length > 0) {
          const userData = userResponse.data[0];
          setCredits(userData.currentBalance);
        } else {
          setError("User data not found");
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, loadingAuth]);

  // Update custom prompt when niche or video title changes (if not edited by user)
  useEffect(() => {
    if (!isCustomPromptEdited) {
      setCustomPrompt(initializeCustomPrompt(niche, videoTitle));
    }
  }, [niche, videoTitle, isCustomPromptEdited]);

  // Initialize custom prompt on component mount
  useEffect(() => {
    setCustomPrompt(initializeCustomPrompt(niche, videoTitle));
  }, []);

  // Construct the AI prompt - always includes the base prompt
  const constructPrompt = (variation = 1) => {
    const base = `${BASE_PROMPT} Style: ${style}. Content niche: ${niche}. Large, bold text displaying: '${videoTitle}'. ${
      enhancedPrompt || customPrompt
    }`;

    // Add variation instructions for the second thumbnail
    if (variation === 2) {
      return `${base} Create a different variation with alternative colors, layout, and visual elements while maintaining the same subject and text.`;
    }
    return base;
  };

  // Enhance the prompt using gemini-2.5-flash-lite model
  const enhancePrompt = async () => {
    if (!customPrompt.trim()) {
      setError("Please enter a custom prompt to enhance");
      return;
    }

    if (apiKeys.length === 0) {
      setError("No API keys available. Please try again later.");
      return;
    }

    setEnhancingPrompt(true);
    setError("");
    setSuccess("");

    try {
      const MODEL_ID = "gemini-2.5-flash-lite";
      const GENERATE_CONTENT_API = "generateContent";
      const apiKey = getRandomApiKey();
      const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:${GENERATE_CONTENT_API}?key=${apiKey}`;

      // Enhancement prompt that includes the base YouTube thumbnail requirements
      const enhancePromptText = `Enhance this YouTube thumbnail prompt for better results: "${customPrompt}". 
      Make it more descriptive and effective for generating high CTR thumbnails. 
      The enhanced prompt should focus on: ${BASE_PROMPT}`;

      const requestBody = {
        contents: [
          {
            role: "user",
            parts: [
              {
                text: enhancePromptText,
              },
            ],
          },
        ],
        generationConfig: {
          thinkingConfig: {
            thinkingBudget: 0,
          },
        },
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      if (
        data.candidates &&
        data.candidates.length > 0 &&
        data.candidates[0].content
      ) {
        const enhancedText = data.candidates[0].content.parts[0].text;
        setEnhancedPrompt(enhancedText);
        setSuccess("Prompt enhanced successfully!");
      } else {
        throw new Error("No enhancement received from API");
      }
    } catch (err) {
      console.error("Error enhancing prompt:", err);
      setError(`Error enhancing prompt: ${err.message}`);
    } finally {
      setEnhancingPrompt(false);
    }
  };

  // Generate a single thumbnail
  const generateSingleThumbnail = async (prompt) => {
    if (apiKeys.length === 0) {
      throw new Error("No API keys available");
    }

    const MODEL_ID = "gemini-2.0-flash-exp-image-generation";
    const apiKey = getRandomApiKey();
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent?key=${apiKey}`;

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          responseModalities: ["IMAGE", "TEXT"],
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();

    // Process the response to get the image
    let thumbnailData = null;
    if (data.candidates && data.candidates.length > 0) {
      for (const candidate of data.candidates) {
        if (candidate.content && candidate.content.parts) {
          for (const part of candidate.content.parts) {
            if (part.inlineData) {
              thumbnailData = {
                dataUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
                mimeType: part.inlineData.mimeType,
                prompt: prompt,
                timestamp: new Date().toISOString(),
              };
              break;
            }
          }
        }
        if (thumbnailData) break;
      }
    }

    if (!thumbnailData) {
      console.log("Full API response:", JSON.stringify(data, null, 2));
      throw new Error("No image was generated from the API response");
    }

    return thumbnailData;
  };

  // Generate two thumbnails
  const generateThumbnails = async () => {
    if (!videoTitle.trim()) {
      setError("Video title is required");
      return;
    }

    if (apiKeys.length === 0) {
      setError("No API keys available. Please try again later.");
      return;
    }

    if (credits < 2) {
      setError(
        "Insufficient credits. You need at least 1 credits to generate two thumbnails."
      );
      return;
    }

    setGenerating(true);
    setError("");
    setSuccess("");
    setGeneratedThumbnails([]); // Clear previous thumbnails

    try {
      // Deduct 1 credits
      const deductResponse = await axios.post(
        `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/deduct-credit`,
        {
          userEmail: user.email,
          amount: 1,
        }
      );

      if (!deductResponse.data.success) {
        throw new Error("Failed to deduct credits");
      }

      // Update credits locally
      setCredits((prev) => prev - 1);

      // Generate first thumbnail
      const prompt1 = constructPrompt(1);
      const thumbnail1 = await generateSingleThumbnail(prompt1);

      // Generate second thumbnail with variation
      const prompt2 = constructPrompt(2);
      const thumbnail2 = await generateSingleThumbnail(prompt2);

      // Update state with both thumbnails
      setGeneratedThumbnails([thumbnail1, thumbnail2]);
      setSuccess("Thumbnails generated successfully!");
    } catch (err) {
      console.error("Error generating thumbnails:", err);
      setError(`Error: ${err.message}`);

      // Refund credits on failure
      try {
        await axios.post(
          `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/refund-credit`,
          {
            userEmail: user.email,
            amount: 1,
          }
        );
        setCredits((prev) => prev + 1);
      } catch (refundErr) {
        console.error("Error refunding credits:", refundErr);
      }
    } finally {
      setGenerating(false);
    }
  };

  // Download a specific thumbnail
  const downloadThumbnail = (index) => {
    if (!generatedThumbnails[index]) return;

    const link = document.createElement("a");
    link.href = generatedThumbnails[index].dataUrl;
    link.download = `youtube-thumbnail-${
      index + 1
    }-${new Date().getTime()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Buy more credits
  const buyMoreCredits = () => {
    // This would typically open a payment modal or redirect to a payment page
    alert("Redirecting to payment page...");
  };

  // Reset form
  const resetForm = () => {
    setVideoTitle("");
    setNiche("gaming");
    setStyle("minimal");
    setCustomPrompt(initializeCustomPrompt("gaming", ""));
    setEnhancedPrompt("");
    setIsCustomPromptEdited(false);
    setGeneratedThumbnails([]);
    setError("");
    setSuccess("");
  };

  if (loadingAuth || loading || loadingKeys) {
    return (
      <div className="loading-container">
        <div className="loading-container d-flex justify-content-center align-items-center">
          <div
            className="spinner-border text-primary"
            role="status"
            style={{ width: "4rem", height: "4rem" }}
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="auth-container">
        <h2>Please log in to use the Thumbnail Generator</h2>
        <button onClick={() => (window.location.href = "/login")}>
          Go to Login
        </button>
        <style jsx>{`
          .auth-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            text-align: center;
          }
          button {
            margin-top: 20px;
            padding: 10px 20px;
            background-color: #4285f4;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 16px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="youtube-thumbnail-generator">
      <div className="header">
        <h1 className="text-white">YouTube Thumbnail Generator</h1>
        <div className="credits-display text-white">
          <span>Credits: {credits}</span>
          {credits < 5 && (
            <button className="buy-credits-btn" onClick={buyMoreCredits}>
              Buy More
            </button>
          )}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="main-content">
        {/* Form Section */}
        <div className="form-section">
          <div className="form-group">
            <label htmlFor="videoTitle">Video Title *</label>
            <input
              id="videoTitle"
              type="text"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              placeholder="Enter your video title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="niche">Niche</label>
            <select
              id="niche"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            >
              <option value="gaming">Gaming</option>
              <option value="vlog">Vlog</option>
              <option value="education">Education</option>
              <option value="business">Business</option>
              <option value="tech">Tech</option>
              <option value="lifestyle">Lifestyle</option>
              <option value="cooking">Cooking</option>
              <option value="travel">Travel</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="style">Style</label>
            <select
              id="style"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
            >
              <option value="minimal">Minimal</option>
              <option value="bold">Bold</option>
              <option value="colorful">Colorful</option>
              <option value="professional">Professional</option>
              <option value="playful">Playful</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="customPrompt">Custom Prompt</label>
            <textarea
              id="customPrompt"
              value={customPrompt}
              onChange={(e) => {
                setCustomPrompt(e.target.value);
                setIsCustomPromptEdited(true);
              }}
              placeholder="Add any specific instructions for the AI..."
              rows={3}
            />
            <button
              type="button"
              className="enhance-btn"
              onClick={enhancePrompt}
              disabled={
                enhancingPrompt || !customPrompt.trim() || apiKeys.length === 0
              }
            >
              {enhancingPrompt ? (
                <>
                  <span className="loading-spinner"></span>
                  <span>AI is enhancing your prompt...</span>
                </>
              ) : (
                "Enhance Prompt"
              )}
            </button>
          </div>

          {enhancedPrompt && (
            <div className="form-group">
              <label htmlFor="enhancedPrompt">Enhanced Prompt</label>
              <textarea
                id="enhancedPrompt"
                value={enhancedPrompt}
                onChange={(e) => setEnhancedPrompt(e.target.value)}
                rows={3}
              />
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="generate-btn"
              onClick={generateThumbnails}
              disabled={
                generating ||
                !videoTitle.trim() ||
                credits < 2 ||
                apiKeys.length === 0
              }
            >
              {generating ? (
                <>
                  <span className="loading-spinner"></span> Generating...
                </>
              ) : (
                "Generate Thumbnails"
              )}
            </button>
            <button type="button" className="reset-btn" onClick={resetForm}>
              Reset
            </button>
          </div>
        </div>

        {/* Preview Section */}
        <div className="preview-section">
          <h2>Preview</h2>
          <div className="preview-container">
            {generating ? (
              <div className="preview-loading">
                <div className="ai-generating-animation">
                  <div className="ai-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-12 h-12"
                    >
                      <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
                    </svg>
                  </div>
                  <div className="ai-text">
                    <p>AI is generating your thumbnails...</p>
                    <div className="ai-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            ) : generatedThumbnails.length > 0 ? (
              <div className="generated-thumbnails">
                {generatedThumbnails.map((thumb, index) => (
                  <div key={index} className="thumbnail-item">
                    <img
                      src={thumb.dataUrl}
                      alt={`Generated thumbnail ${index + 1}`}
                      className="thumbnail-image"
                    />
                    <button
                      className="download-btn"
                      onClick={() => downloadThumbnail(index)}
                    >
                      Download Thumbnail {index + 1}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="preview-placeholder">
                <p>Your generated thumbnails will appear here</p>
                <div className="thumbnail-frame">
                  <div className="thumbnail-content">
                    <div className="thumbnail-title">
                      {videoTitle || "Video Title"}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .youtube-thumbnail-generator {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: Arial, sans-serif;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .credits-display {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .buy-credits-btn {
          background-color: #4285f4;
          color: white;
          border: none;
          padding: 5px 10px;
          border-radius: 4px;
          cursor: pointer;
        }

        .error-message {
          color: #d32f2f;
          background-color: #ffebee;
          padding: 10px;
          border-radius: 4px;
          margin-bottom: 15px;
        }

        .success-message {
          color: #388e3c;
          background-color: #e8f5e9;
          padding: 10px;
          border-radius: 4px;
          margin-bottom: 15px;
        }

        .main-content {
          display: flex;
          gap: 30px;
          margin-bottom: 40px;
        }

        .form-section {
          flex: 1;
          background-color: #f9f9f9;
          padding: 20px;
          border-radius: 8px;
        }

        .form-group {
          margin-bottom: 15px;
        }

        label {
          display: block;
          margin-bottom: 5px;
          font-weight: bold;
        }

        input[type="text"],
        select,
        textarea {
          width: 100%;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 4px;
          box-sizing: border-box;
        }

        .enhance-btn {
          background-color: #fbbc05;
          color: #333;
          border: none;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          margin-top: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .enhance-btn:disabled {
          background-color: #ccc;
          cursor: not-allowed;
        }

        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .generate-btn,
        .reset-btn {
          padding: 10px 15px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .generate-btn {
          background-color: #ea4335;
          color: white;
          flex: 1;
        }

        .generate-btn:disabled {
          background-color: #ccc;
          cursor: not-allowed;
        }

        .reset-btn {
          background-color: #f1f1f1;
          color: #333;
        }

        .loading-spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .preview-section {
          flex: 1;
          background-color: #f9f9f9;
          padding: 20px;
          border-radius: 8px;
        }

        .preview-container {
          margin-bottom: 20px;
        }

        .generated-thumbnails {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .thumbnail-item {
          text-align: center;
        }

        .thumbnail-image {
          max-width: 100%;
          border-radius: 4px;
          margin-bottom: 10px;
        }

        .download-btn {
          background-color: #34a853;
          color: white;
          border: none;
          padding: 8px 15px;
          border-radius: 4px;
          cursor: pointer;
        }

        .preview-placeholder {
          text-align: center;
          padding: 20px;
        }

        .thumbnail-frame {
          width: 100%;
          aspect-ratio: 16/9;
          background-color: #333;
          border-radius: 4px;
          margin-top: 15px;
          position: relative;
          overflow: hidden;
        }

        .thumbnail-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          padding: 20px;
          box-sizing: border-box;
        }

        .thumbnail-title {
          font-size: 24px;
          font-weight: bold;
          text-align: center;
          color: #ff0000;
          text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
        }

        .preview-info {
          margin-top: 20px;
        }

        .prompt-preview {
          background-color: #e0e0e0;
          padding: 10px;
          border-radius: 4px;
          font-size: 14px;
          max-height: 150px;
          overflow-y: auto;
          word-wrap: break-word;
        }

        .loading-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          font-size: 24px;
        }

        .preview-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          text-align: center;
        }

        .ai-generating-animation {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .ai-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #4285f4, #34a853);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: pulse 2s infinite;
        }

        .ai-icon svg {
          color: white;
          width: 48px;
          height: 48px;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(66, 133, 244, 0.7);
          }
          70% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(66, 133, 244, 0);
          }
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(66, 133, 244, 0);
          }
        }

        .ai-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .ai-text p {
          font-size: 18px;
          font-weight: 500;
          color: #333;
        }

        .ai-dots {
          display: flex;
          gap: 4px;
        }

        .ai-dots span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #4285f4;
          animation: bounce 1.4s infinite ease-in-out both;
        }

        .ai-dots span:nth-child(1) {
          animation-delay: -0.32s;
        }

        .ai-dots span:nth-child(2) {
          animation-delay: -0.16s;
        }

        @keyframes bounce {
          0%,
          80%,
          100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }

        @media (max-width: 768px) {
          .main-content {
            flex-direction: column;
          }

          .youtube-thumbnail-generator {
            padding: 10px;
          }

          .header {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .ai-generating-animation {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default YouTubeThumbnailGenerator;
