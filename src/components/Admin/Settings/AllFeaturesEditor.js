import React, { useState, useEffect } from "react";
import axios from "axios";

const AllFeaturesEditor = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("sectionTitle");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features"
      );
      setData(response.data.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load data");
      setLoading(false);
      console.error("Error fetching data:", err);
    }
  };

  const handleInputChange = (section, field, value) => {
    setData((prevData) => {
      const newData = { ...prevData };

      // Handle nested fields (using dot notation like "leftContent.title")
      if (field.includes(".")) {
        const fieldParts = field.split(".");
        let current = newData[section];

        for (let i = 0; i < fieldParts.length - 1; i++) {
          if (!current[fieldParts[i]]) current[fieldParts[i]] = {};
          current = current[fieldParts[i]];
        }

        current[fieldParts[fieldParts.length - 1]] = value;
      } else {
        if (!newData[section]) newData[section] = {};
        newData[section][field] = value;
      }

      return newData;
    });
  };

  const handleArrayChange = (section, arrayPath, index, value) => {
    setData((prevData) => {
      const newData = { ...prevData };

      // Navigate to the array
      const pathParts = arrayPath.split(".");
      let current = newData[section];

      for (let i = 0; i < pathParts.length - 1; i++) {
        current = current[pathParts[i]];
      }

      // Update the array item
      const arrayName = pathParts[pathParts.length - 1];
      current[arrayName][index] = value;

      return newData;
    });
  };

  const handlePointChange = (section, pointsPath, pointIndex, field, value) => {
    setData((prevData) => {
      const newData = { ...prevData };

      // Navigate to the points array
      const pathParts = pointsPath.split(".");
      let current = newData[section];

      for (let i = 0; i < pathParts.length - 1; i++) {
        current = current[pathParts[i]];
      }

      // Update the point
      const arrayName = pathParts[pathParts.length - 1];
      current[arrayName][pointIndex][field] = value;

      return newData;
    });
  };

  const handleSave = async (section) => {
    try {
      setLoading(true);
      const sectionData = data[section];
      await axios.patch(
        `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/${section}`,
        sectionData
      );
      setSuccess(`${section} updated successfully!`);
      setTimeout(() => setSuccess(""), 3000);
      setLoading(false);
    } catch (err) {
      setError(`Failed to save ${section}`);
      setLoading(false);
      console.error("Error saving data:", err);
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleImageUpload = async (event, section, imageType, index = null) => {
    const file = event.target.files[0];
    if (!file) return;

    // File size check
    const maxSize = 2 * 1024 * 1024; // 2 MB
    if (file.size > maxSize) {
      setError("File size exceeds 2 MB. Please upload a smaller image.");
      setTimeout(() => setError(null), 3000);
      return;
    }

    // Create FormData for file upload
    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);

      // Upload the image to the new endpoint
      const uploadResponse = await fetch(
        "https://server.enjoywiki.com/image-server/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (uploadData.file && uploadData.file.url) {
        const imagePath = uploadData.file.url;

        // Then update the image in all-features
        const requestData = { imagePath };
        if (index !== null) requestData.index = index;

        await axios.patch(
          `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/image/${section}/${imageType}`,
          requestData
        );

        // Refresh data
        await fetchData();

        setSuccess("Image uploaded successfully!");
        setTimeout(() => setSuccess(""), 3000);
      }
    } catch (err) {
      setError("Failed to upload image");
      console.error("Error uploading image:", err);
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  };
  const handleTextInputChange = (e, section, component, key) => {
    const value = e.target.value;

    setData((prevData) => ({
      ...prevData,
      [section]: {
        ...prevData[section],
        [component]: {
          ...prevData[section]?.[component],
          [key]: value,
        },
      },
    }));
  };

  // Add the new handleImageRemove function
  const handleImageRemove = async (section, imageType, index = null) => {
    try {
      setLoading(true);

      // Update with empty string to remove the image
      const requestData = { imagePath: "" };
      if (index !== null) requestData.index = index;

      await axios.patch(
        `https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/image/${section}/${imageType}`,
        requestData
      );

      // Refresh data
      await fetchData();

      setSuccess("Image removed successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to remove image");
      console.error("Error removing image:", err);
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (
      window.confirm(
        "Are you sure you want to reset all content to default values?"
      )
    ) {
      try {
        setLoading(true);
        await axios.post("https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/api/all-features/reset");
        await fetchData();
        setSuccess("All content reset to default!");
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError("Failed to reset content");
        console.error("Error resetting content:", err);
        setTimeout(() => setError(null), 3000);
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading && !data)
    return <div className="text-center my-5">Loading...</div>;
  if (error && !data) return <div className="alert alert-danger">{error}</div>;
  if (!data)
    return <div className="alert alert-warning">No data available</div>;

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-light">All Features Section Editor</h2>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "sectionTitle" ? "active" : ""
            }`}
            onClick={() => setActiveTab("sectionTitle")}
          >
            Section Title
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "contentOne" ? "active" : ""}`}
            onClick={() => setActiveTab("contentOne")}
          >
            Writing Tools Section
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "contentTwo" ? "active" : ""}`}
            onClick={() => setActiveTab("contentTwo")}
          >
            ChatBot & Video Section
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "contentThree" ? "active" : ""
            }`}
            onClick={() => setActiveTab("contentThree")}
          >
            AI Image Section
          </button>
        </li>
      </ul>

      {/* Section Title Tab */}
      {activeTab === "sectionTitle" && (
        <div className="card p-4">
          <h3 className="mb-3">Section Title</h3>

          <div className="mb-3">
            <label className="form-label">Tagline</label>
            <input
              type="text"
              className="form-control"
              value={data.sectionTitle?.tagline || ""}
              onChange={(e) =>
                handleInputChange("sectionTitle", "tagline", e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Main Title (HTML supported)</label>
            <textarea
              className="form-control"
              rows="3"
              value={data.sectionTitle?.mainTitle || ""}
              onChange={(e) =>
                handleInputChange("sectionTitle", "mainTitle", e.target.value)
              }
            ></textarea>
            <small className="text-muted">
              Use &lt;br /&gt; for line breaks and &lt;span&gt; for highlights
            </small>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => handleSave("sectionTitle")}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      )}

      {/* Content One Tab */}
      {activeTab === "contentOne" && (
        <div className="card p-4">
          <h3 className="mb-3">Writing Tools Section</h3>

          <h4 className="mt-4">Left Content</h4>

          <div className="mb-3">
            <label className="form-label">Category</label>
            <input
              type="text"
              className="form-control"
              value={data.contentOne?.leftContent?.category || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentOne",
                  "leftContent.category",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={data.contentOne?.leftContent?.title || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentOne",
                  "leftContent.title",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Subtitle (HTML supported)</label>
            <input
              type="text"
              className="form-control"
              value={data.contentOne?.leftContent?.subtitle || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentOne",
                  "leftContent.subtitle",
                  e.target.value
                )
              }
            />
          </div>

          <h5 className="mt-3">Feature Points</h5>
          {data.contentOne?.leftContent?.points?.map((point, index) => (
            <div className="card p-3 mb-2" key={index}>
              <div className="mb-2">
                <label className="form-label">Point {index + 1}</label>
                <input
                  type="text"
                  className="form-control"
                  value={point.text || ""}
                  onChange={(e) =>
                    handlePointChange(
                      "contentOne",
                      "leftContent.points",
                      index,
                      "text",
                      e.target.value
                    )
                  }
                />
              </div>
            </div>
          ))}

          <div className="mb-3">
            <label className="form-label">Button Text</label>
            <input
              type="text"
              className="form-control"
              value={data.contentOne?.leftContent?.buttonText || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentOne",
                  "leftContent.buttonText",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Button Link</label>
            <input
              type="text"
              className="form-control"
              value={data.contentOne?.leftContent?.buttonLink || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentOne",
                  "leftContent.buttonLink",
                  e.target.value
                )
              }
            />
          </div>

          <h4 className="mt-4">Right Content</h4>

          <div className="mb-3">
            <label className="form-label">Image</label>
            <div className="d-flex mb-2">
              {data.contentOne?.rightContent?.image && (
                <img
                  src={data.contentOne.rightContent.image}
                  alt="Content"
                  className="img-thumbnail me-3"
                  style={{ maxHeight: "100px" }}
                />
              )}
              <input
                type="text"
                className="form-control"
                value={data.contentOne?.rightContent?.image || ""}
                onChange={(e) =>
                  handleTextInputChange(
                    e,
                    "contentOne",
                    "rightContent",
                    "image"
                  )
                }
                placeholder="Enter image URL"
              />
            </div>
          </div>

          <button
            className="btn btn-primary mt-3"
            onClick={() => handleSave("contentOne")}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      )}

      {/* Content Two Tab */}
      {activeTab === "contentTwo" && (
        <div className="card p-4">
          <h3 className="mb-3">ChatBot & Video Section</h3>

          <h4 className="mt-3">Chat Bot</h4>
          <div className="mb-3">
            <label className="form-label">Category</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.chatBot?.category || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "chatBot.category",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.chatBot?.title || ""}
              onChange={(e) =>
                handleInputChange("contentTwo", "chatBot.title", e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.chatBot?.description || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "chatBot.description",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Button Text</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.chatBot?.buttonText || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "chatBot.buttonText",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Button Link</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.chatBot?.buttonLink || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "chatBot.buttonLink",
                  e.target.value
                )
              }
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Content Image</label>
            <div className="d-flex mb-2">
              {data.contentTwo?.chatBot?.image && (
                <img
                  src={data.contentTwo.chatBot.image}
                  alt="ChatBot"
                  className="img-thumbnail me-3"
                  style={{ maxHeight: "100px" }}
                />
              )}
              <input
                type="text"
                className="form-control"
                value={data.contentTwo?.chatBot?.image || ""}
                onChange={(e) =>
                  handleTextInputChange(e, "contentTwo", "chatBot", "image")
                }
                placeholder="Enter image URL"
              />
            </div>
          </div>

          <h4 className="mt-4">Video Generator</h4>
          <div className="mb-3">
            <label className="form-label">Category</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.videoGenerator?.category || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "videoGenerator.category",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.videoGenerator?.title || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "videoGenerator.title",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.videoGenerator?.description || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "videoGenerator.description",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Button Text</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.videoGenerator?.buttonText || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "videoGenerator.buttonText",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Button Link</label>
            <input
              type="text"
              className="form-control"
              value={data.contentTwo?.videoGenerator?.buttonLink || ""}
              onChange={(e) =>
                handleInputChange(
                  "contentTwo",
                  "videoGenerator.buttonLink",
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Content Image</label>
            <div className="d-flex mb-2">
              {data.contentTwo?.videoGenerator?.image && (
                <img
                  src={data.contentTwo.videoGenerator.image}
                  alt="Video Generator"
                  className="img-thumbnail me-3"
                  style={{ maxHeight: "100px" }}
                />
              )}
              <input
                type="text"
                className="form-control"
                value={data.contentTwo?.videoGenerator?.image || ""}
                onChange={(e) =>
                  handleTextInputChange(
                    e,
                    "contentTwo",
                    "videoGenerator",
                    "image"
                  )
                }
                placeholder="Enter image URL"
              />
            </div>
          </div>

          <button
            className="btn btn-primary mt-3"
            onClick={() => handleSave("contentTwo")}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      )}

      {/* Content Three Tab */}
      {/* Content Three Tab */}
{activeTab === "contentThree" && (
  <div className="card p-4">
    <h3 className="mb-3">AI Image Section</h3>
    <h4 className="mt-4">Left Content (Gallery)</h4>
    <div className="mb-3">
      <label className="form-label">Gallery Images</label>
      <div className="row">
        {data.contentThree?.leftContent?.images?.map((image, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card">
              {image && (
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="card-img-top"
                  style={{ height: "120px", objectFit: "cover" }}
                />
              )}
              <div className="card-body p-2">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={image || ""}
                    onChange={(e) => {
                      const newImages = [...data.contentThree.leftContent.images];
                      newImages[index] = e.target.value;
                      handleInputChange(
                        "contentThree",
                        "leftContent.images",
                        newImages
                      );
                    }}
                    placeholder="Enter image URL"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <h4 className="mt-4">Right Content</h4>

    <div className="mb-3">
      <label className="form-label">Category</label>
      <input
        type="text"
        className="form-control"
        value={data.contentThree?.rightContent?.category || ""}
        onChange={(e) =>
          handleInputChange(
            "contentThree",
            "rightContent.category",
            e.target.value
          )
        }
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Title</label>
      <input
        type="text"
        className="form-control"
        value={data.contentThree?.rightContent?.title || ""}
        onChange={(e) =>
          handleInputChange(
            "contentThree",
            "rightContent.title",
            e.target.value
          )
        }
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Description (HTML supported)</label>
      <textarea
        className="form-control"
        rows="3"
        value={data.contentThree?.rightContent?.description || ""}
        onChange={(e) =>
          handleInputChange(
            "contentThree",
            "rightContent.description",
            e.target.value
          )
        }
      ></textarea>
    </div>

    <h5 className="mt-3">Feature Columns</h5>

    {data.contentThree?.rightContent?.featureColumns?.map(
      (column, colIndex) => (
        <div key={colIndex} className="card p-3 mb-3">
          <h6>Column {colIndex + 1}</h6>
          {column.map((feature, featureIndex) => (
            <div className="mb-2" key={feature.id || featureIndex}>
              <label className="form-label">
                Feature {featureIndex + 1}
              </label>
              <input
                type="text"
                className="form-control"
                value={feature.text || ""}
                onChange={(e) => {
                  const newFeatureColumns = [
                    ...data.contentThree.rightContent.featureColumns,
                  ];
                  newFeatureColumns[colIndex][featureIndex].text =
                    e.target.value;
                  handleInputChange(
                    "contentThree",
                    "rightContent.featureColumns",
                    newFeatureColumns
                  );
                }}
              />
            </div>
          ))}
        </div>
      )
    )}

    <div className="mb-3">
      <label className="form-label">Button Text</label>
      <input
        type="text"
        className="form-control"
        value={data.contentThree?.rightContent?.buttonText || ""}
        onChange={(e) =>
          handleInputChange(
            "contentThree",
            "rightContent.buttonText",
            e.target.value
          )
        }
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Button Link</label>
      <input
        type="text"
        className="form-control"
        value={data.contentThree?.rightContent?.buttonLink || ""}
        onChange={(e) =>
          handleInputChange(
            "contentThree",
            "rightContent.buttonLink",
            e.target.value
          )
        }
      />
    </div>

    <button
      className="btn btn-primary mt-3"
      onClick={() => handleSave("contentThree")}
      disabled={loading}
    >
      {loading ? "Saving..." : "Save Changes"}
    </button>
  </div>
)}

      <div className="mt-4">
        <button
          className="btn btn-danger"
          onClick={handleReset}
          disabled={loading}
        >
          Reset All to Default
        </button>
      </div>
    </div>
  );
};

export default AllFeaturesEditor;
