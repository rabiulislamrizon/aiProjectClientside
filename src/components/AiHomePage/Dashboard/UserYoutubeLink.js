import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com"; // Change if needed

const UserYoutubeLink = ({ userId }) => {
  const [youtubeLink, setYoutubeLink] = useState("");
  const [linkId, setLinkId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch user's existing YouTube link
  useEffect(() => {
    const fetchYoutubeLink = async () => {
      try {
        const res = await axios.get(`${API_BASE}/user-youtube`);
        const userLink = res.data.find((link) => link.userId === userId);

        if (userLink) {
          setYoutubeLink(userLink.youtube);
          setLinkId(userLink._id);
        }
      } catch (error) {
        console.error("Error fetching YouTube link", error);
      } finally {
        setLoading(false);
      }
    };

    fetchYoutubeLink();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (linkId) {
        // Update existing link
        await axios.put(`${API_BASE}/edit-user-youtube/${linkId}`, {
          youtube: youtubeLink,
        });
        setMessage("YouTube link updated successfully!");
      } else {
        // Add new link
        const res = await axios.post(`${API_BASE}/add-user-youtube`, {
          youtube: youtubeLink,
          userId,
        });
        setLinkId(res.data.insertedId);
        setMessage("YouTube link added successfully!");
      }
    } catch (error) {
      console.error("Error saving YouTube link", error);
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm rounded">
        <div className="card-body">
          <h4 className="mb-3">
            {linkId ? "Update Your YouTube Video" : "Submit Your YouTube Video"}
          </h4>

          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">YouTube Video URL</label>
                <input
                  type="url"
                  className="form-control"
                  placeholder="https://www.youtube.com/watch?v=xxxx"
                  value={youtubeLink}
                  onChange={(e) => setYoutubeLink(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                {linkId ? "Update Link" : "Submit Link"}
              </button>
            </form>
          )}

          {message && (
            <div className="alert alert-info mt-3" role="alert">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserYoutubeLink;
