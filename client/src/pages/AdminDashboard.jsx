import API_URL from "../api";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  Leaf,
  LogOut,
  ClipboardList,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Trash2,
  MapPin,
  RefreshCw
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("token");

  // Fetch all reports
  const fetchReports = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `${API_URL}/api/reports`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReports(response.data.reports || response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load reports"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Update report status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `${API_URL}/api/reports/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReports(prev =>
        prev.map(report =>
          report._id === id
            ? { ...report, status }
            : report
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Status update failed"
      );
    }
  };

  // Delete report
  const deleteReport = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this report?"
      )
    ) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/reports/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReports(prev =>
        prev.filter(report => report._id !== id)
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Delete failed"
      );
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Dashboard statistics
  const reported = reports.filter(
    r => r.status === "Reported"
  ).length;

  const progress = reports.filter(
    r => r.status === "In Progress"
  ).length;

  const collected = reports.filter(
    r => r.status === "Collected"
  ).length;

  // Chart data
  const statusData = [
    { name: "Reported", value: reported },
    { name: "In Progress", value: progress },
    { name: "Collected", value: collected }
  ];

  const categoryData = [
    {
      name: "Household Waste",
      value: reports.filter(
        r => r.category === "Household Waste"
      ).length
    },
    {
      name: "Plastic Waste",
      value: reports.filter(
        r => r.category === "Plastic Waste"
      ).length
    },
    {
      name: "Street Garbage",
      value: reports.filter(
        r => r.category === "Street Garbage"
      ).length
    },
    {
      name: "Other",
      value: reports.filter(
        r => r.category === "Other"
      ).length
    }
  ];

  const chartColors = [
    "#e9a23b",
    "#4b91d1",
    "#36a269",
    "#9674c8"
  ];

  // Search and filter reports
  const filteredReports = reports.filter(report => {
    const matchesStatus =
      filter === "All" || report.status === filter;

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      report.title?.toLowerCase().includes(search) ||
      report.location?.toLowerCase().includes(search) ||
      report.category?.toLowerCase().includes(search) ||
      report.reportedBy?.name?.toLowerCase().includes(search);

    return matchesStatus && matchesSearch;
  });

  // Reusable CSS bar chart
  const renderChart = (data) => (
    <div className="simple-chart">
      {data.map((item, index) => {
        const percentage = reports.length
          ? (item.value / reports.length) * 100
          : 0;

        return (
          <div className="simple-chart-row" key={item.name}>
            <span>{item.name}</span>

            <div className="simple-chart-track">
              <div
                className="simple-chart-bar"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: chartColors[index]
                }}
              />
            </div>

            <strong>{item.value}</strong>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="dashboard-page">

      {/* Navigation */}
      <nav className="top-navbar">
        <Link to="/admin" className="brand">
          <Leaf size={25} />
          EcoTrack
          <span className="admin-tag">ADMIN</span>
        </Link>

        <div className="nav-actions">
          <button
            onClick={fetchReports}
            className="logout-btn"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            onClick={logout}
            className="logout-btn"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-content">

        {/* Page heading */}
        <div className="page-heading">
          <div>
            <span className="eyebrow">
              ADMINISTRATION PANEL
            </span>

            <h1>Admin Dashboard</h1>

            <p>
              Monitor garbage reports and manage collection activities.
            </p>
          </div>
        </div>

        {/* Summary cards */}
        <div className="admin-summary-grid">

          <div className="admin-stat-card">
            <div className="stat-icon green-stat">
              <ClipboardList />
            </div>

            <div>
              <strong>{reports.length}</strong>
              <span>Total Reports</span>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon orange-stat">
              <AlertCircle />
            </div>

            <div>
              <strong>{reported}</strong>
              <span>Reported</span>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon blue-stat">
              <Clock3 />
            </div>

            <div>
              <strong>{progress}</strong>
              <span>In Progress</span>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon green-stat">
              <CheckCircle2 />
            </div>

            <div>
              <strong>{collected}</strong>
              <span>Collected</span>
            </div>
          </div>

        </div>

        {/* Analytics section */}
        <div className="analytics-section">

          <div className="analytics-heading">
            <h2>Waste Management Analytics</h2>
            <p>
              Visual overview of reports and waste categories.
            </p>
          </div>

          <div className="analytics-grid">

            <div className="analytics-card">
              <h3>Reports by Status</h3>
              {renderChart(statusData)}
            </div>

            <div className="analytics-card">
              <h3>Waste Category Distribution</h3>
              {renderChart(categoryData)}
            </div>

          </div>
        </div>

        {/* Reports heading and filters */}
        <div className="admin-list-heading">

          <div>
            <h2>Garbage Reports</h2>
            <p>
              Review submissions and update their status.
            </p>
          </div>

          <div className="admin-search-filter">

            <input
              type="text"
              placeholder="Search title, location, category..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />

            <select
              className="filter-select"
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="All">All Reports</option>
              <option value="Reported">Reported</option>
              <option value="In Progress">In Progress</option>
              <option value="Collected">Collected</option>
            </select>

          </div>
        </div>

        {/* Loading and errors */}
        {loading && <p>Loading reports...</p>}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {/* Empty state */}
        {!loading &&
          !error &&
          filteredReports.length === 0 && (
            <div className="empty-state">
              <ClipboardList size={42} />
              <h3>No reports found</h3>
              <p>
                There are no reports under this category.
              </p>
            </div>
          )}

        {/* Report cards */}
        <div className="admin-report-list">

          {filteredReports.map(report => (

            <article
              className="admin-report-card"
              key={report._id}
            >

              <div className="admin-report-main">

                <div className="admin-report-title">

                  <span className="category-label">
                    {report.category}
                  </span>

                  <h3>{report.title}</h3>

                  <p>{report.description}</p>

                  <div className="report-location">
                    <MapPin size={16} />
                    {report.location}
                  </div>

                  <span className="reported-user">
                    Submitted by:{" "}
                    {report.reportedBy?.name || "Unknown"}
                  </span>

                </div>

                <div className="admin-report-actions">

                  <span
                    className={`status-badge ${
                      report.status === "Collected"
                        ? "collected"
                        : report.status === "In Progress"
                        ? "in-progress"
                        : "reported"
                    }`}
                  >
                    {report.status}
                  </span>

                  <label>Update Status</label>

                  <select
                    value={report.status}
                    onChange={e =>
                      updateStatus(
                        report._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Reported">
                      Reported
                    </option>

                    <option value="In Progress">
                      In Progress
                    </option>

                    <option value="Collected">
                      Collected
                    </option>
                  </select>

                  <button
                    className="delete-report-btn"
                    onClick={() => deleteReport(report._id)}
                  >
                    <Trash2 size={16} />
                    Delete Report
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

      </main>
    </div>
  );
}

export default AdminDashboard;
