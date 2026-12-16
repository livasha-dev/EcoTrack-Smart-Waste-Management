import API_URL from "../api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Leaf, MapPin, FileText, Send, ClipboardList, LogOut } from "lucide-react";

function ReportGarbage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    category: "Household Waste",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_URL}/api/reports`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(response.data.message || "Report submitted successfully!");
      navigate("/my-reports");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit report");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <nav className="top-navbar">
        <Link to="/report" className="brand">
          <Leaf size={25} /> EcoTrack
        </Link>
        <div className="nav-actions">
          <Link to="/my-reports">
            <ClipboardList size={17} /> My Reports
          </Link>
          <button onClick={logout} className="logout-btn">
            <LogOut size={17} /> Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-content">
        <div className="page-heading">
          <div>
            <span className="eyebrow">KEEP YOUR COMMUNITY CLEAN</span>
            <h1>Report Garbage</h1>
            <p>Help us identify waste problems and make your neighbourhood cleaner.</p>
          </div>
        </div>

        <div className="report-form-layout">
          <div className="report-info-panel">
            <div className="info-icon"><Leaf size={30} /></div>
            <h2>Make a Difference</h2>
            <p>Your report helps the local administration identify and manage garbage collection more efficiently.</p>

            <div className="info-point">
              <MapPin size={19} />
              <span>Provide the exact waste location.</span>
            </div>
            <div className="info-point">
              <FileText size={19} />
              <span>Describe the waste problem clearly.</span>
            </div>
            <div className="info-point">
              <Send size={19} />
              <span>Submit and track your report status.</span>
            </div>
          </div>

          <div className="report-form-card">
            <h2>Report Details</h2>
            <p className="form-subtitle">Fill in the information below.</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Report Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Garbage near bus stop"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="5"
                  placeholder="Describe the waste problem..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Waste Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter the exact location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Waste Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option>Household Waste</option>
                  <option>Plastic Waste</option>
                  <option>Street Garbage</option>
                  <option>Other</option>
                </select>
              </div>

              <button className="primary-btn submit-report-btn" type="submit" disabled={loading}>
                <Send size={17} />
                {loading ? "Submitting..." : "Submit Garbage Report"}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ReportGarbage;
