import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        backgroundImage: "url('/images/campus-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          background: "rgba(24, 90, 157, 0.85)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "24px 0",
          boxShadow: "2px 0 8px rgba(0,0,0,0.2)",
        }}
      >
        <div>
          <h2 style={{ textAlign: "center", marginBottom: "40px", fontWeight: 600 }}>
            Admin Panel
          </h2>
          <nav>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <SidebarItem label="🏠 Dashboard" onClick={() => navigate("/admin/dashboard")} />
              <SidebarItem label="📈 Smart Analytics" onClick={() => navigate("/admin/analytics")} />
              <SidebarItem label="👥 Manage Users" onClick={() => alert("Coming soon!")} />
              <SidebarItem label="⚙️ Settings" onClick={() => alert("Settings under development")} />
            </ul>
          </nav>
        </div>

        <div>
          <SidebarItem
            label="🚪 Logout"
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
            isLogout
          />
        </div>
      </div>

      {/* Main content area */}
      <div
        style={{
          flex: 1,
          padding: "40px",
          color: "#fff",
          backdropFilter: "blur(10px)",
          background: "rgba(0,0,0,0.3)",
          overflowY: "auto",
        }}
      >
        <h1 style={{ fontSize: "32px", fontWeight: 600 }}>Welcome, Admin 👋</h1>
        <p style={{ color: "#f0f0f0" }}>Monitor and manage your campus efficiently.</p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
            marginTop: "40px",
          }}
        >
          <StatCard title="Total Students" value="1,243" />
          <StatCard title="Total Teachers" value="82" />
          <StatCard title="Active Courses" value="35" />
          <StatCard title="Pending Requests" value="12" />
        </div>
      </div>
    </div>
  );
};

// Sidebar Button Component
const SidebarItem = ({ label, onClick, isLogout }) => (
  <li
    onClick={onClick}
    style={{
      padding: "14px 24px",
      cursor: "pointer",
      background: isLogout ? "rgba(255, 80, 80, 0.2)" : "transparent",
      transition: "0.3s",
    }}
    onMouseOver={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
    onMouseOut={(e) =>
      (e.currentTarget.style.background = isLogout ? "rgba(255, 80, 80, 0.2)" : "transparent")
    }
  >
    {label}
  </li>
);

// Stat card component
const StatCard = ({ title, value }) => (
  <div
    style={{
      background: "rgba(255,255,255,0.2)",
      borderRadius: "12px",
      padding: "24px",
      textAlign: "center",
      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    }}
  >
    <h3 style={{ fontSize: "18px", marginBottom: "10px", color: "#ffcc00" }}>{title}</h3>
    <p style={{ fontSize: "26px", fontWeight: "bold", color: "#fff" }}>{value}</p>
  </div>
);

export default AdminDashboardPage;

