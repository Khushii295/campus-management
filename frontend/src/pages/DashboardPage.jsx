import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }

    try {
      setUser(JSON.parse(userData));
    } catch (err) {
      console.error("Failed to parse user data:", err);
      localStorage.removeItem("user");
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) {
    return (
      <div
        style={{
          display: "flex",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "1.5rem",
        }}
      >
        Loading dashboard...
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage: "url('/images/campus-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        color: "#fff",
        position: "relative",
      }}
    >
      {/* Navbar */}
      <div
        style={{
          width: "100%",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.2)",
          borderBottom: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        <h2 style={{ fontWeight: "600", letterSpacing: "1px" }}>
          🎓 Campus Management
        </h2>
        <button
          onClick={handleLogout}
          style={{
            background: "#e74c3c",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "background 0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#c0392b")}
          onMouseOut={(e) => (e.target.style.background = "#e74c3c")}
        >
          Logout
        </button>
      </div>

      {/* Welcome Section */}
      <div
        style={{
          marginTop: "60px",
          background: "rgba(255, 255, 255, 0.25)",
          borderRadius: "20px",
          padding: "40px 60px",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(12px)",
          textAlign: "center",
          maxWidth: "700px",
        }}
      >
        <h1 style={{ marginBottom: "15px", textShadow: "1px 1px 4px #000" }}>
          Welcome, {user.name || "User"} 👋
        </h1>
        <p style={{ fontSize: "1.1rem", marginBottom: "20px" }}>
          Role: <strong>{user.role?.toUpperCase() || "STUDENT"}</strong>
        </p>
        <p style={{ fontSize: "1rem", color: "#f0f0f0" }}>
          Logged in as: <strong>{user.email}</strong>
        </p>
      </div>

      {/* Info Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "50px",
          flexWrap: "wrap",
        }}
      >
        {[
          { title: "Total Students", value: "1,200+" },
          { title: "Teachers", value: "85" },
          { title: "Courses", value: "45" },
        ].map((card, index) => (
          <div
            key={index}
            style={{
              backdropFilter: "blur(12px)",
              background: "rgba(255,255,255,0.25)",
              borderRadius: "16px",
              padding: "25px 35px",
              width: "200px",
              textAlign: "center",
              boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
              transition: "transform 0.3s ease, background 0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "translateY(-5px)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <h3 style={{ marginBottom: "10px", color: "#fff" }}>{card.title}</h3>
            <p style={{ fontSize: "1.4rem", fontWeight: "bold" }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
