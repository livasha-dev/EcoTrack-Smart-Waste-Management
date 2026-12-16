import API_URL from "../api";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Leaf, Plus, LogOut, MapPin, CalendarDays, ClipboardList } from "lucide-react";

function MyReports() {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${API_URL}/api/reports/my-reports`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setReports(response.data.reports || response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load reports");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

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
          <Link to="/report">Report Waste</Link>
          <button onClick={logout} className="logout-btn">
            <LogOut size={17} /> Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-content">
        <div className="page-heading">
          <div>
            <span className="eyebrow">CITIZEN DASHBOARD</span>
            <h1>My Reports</h1>
            <p>Track and manage the waste reports you've submitted.</p>
          </div>
          <Link to="/report" className="add-report-btn">
            <Plus size={18} /> New Report
          </Link>
        </div>

        <div className="report-summary">
          <div className="summary-card">
            <ClipboardList size={23} />
            <div><strong>{reports.length}</strong><span>Total Reports</span></div>
          </div>
          <div className="summary-card">
            <div className="status-dot reported-dot" />
            <div><strong>{reports.filter(r => r.status === "Reported").length}</strong><span>Reported</span></div>
          </div>
          <div className="summary-card">
            <div className="status-dot progress-dot" />
            <div><strong>{reports.filter(r => r.status === "In Progress").length}</strong><span>In Progress</span></div>
          </div>
          <div className="summary-card">
            <div className="status-dot collected-dot" />
            <div><strong>{reports.filter(r => r.status === "Collected").length}</strong><span>Collected</span></div>
          </div>
        </div>

        <div className="section-heading">
          <h2>Submitted Reports</h2>
          <span>{reports.length} reports found</span>
        </div>

        {loading && <p>Loading your reports...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && reports.length === 0 && (
          <div className="empty-state">
            <ClipboardList size={45} />
            <h3>No reports yet</h3>
            <p>Start by reporting garbage in your neighbourhood.</p>
            <Link to="/report" className="add-report-btn">Submit First Report</Link>
          </div>
        )}

        <div className="modern-report-grid">
          {reports.map(report => (
            <article className="modern-report-card" key={report._id}>
              <div className="report-card-top">
                <span className="category-label">{report.category}</span>
                <span className={`status-badge ${report.status === "Collected" ? "collected" : report.status === "In Progress" ? "in-progress" : "reported"}`}>
                  {report.status}
                </span>
              </div>
              <h3>{report.title}</h3>
              <p className="report-description">{report.description}</p>
              <div className="report-location">
                <MapPin size={17} /> {report.location}
              </div>
              <div className="report-date">
                <CalendarDays size={16} />
                {new Date(report.createdAt).toLocaleDateString()}
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default MyReports;
