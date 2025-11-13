import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await loginUser({ email, password });

      // 🧠 Handle multiple possible backend formats safely
      const userData =
        response.user || response.data?.user || response.data || response;

      if (!userData || !userData.email) {
        throw new Error("Invalid response format: user data missing");
      }

      // ✅ Save valid token and user info
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem(
        "token",
        response.token || response.data?.token || ""
      );

      alert("Login successful!");
      if (userData.role === "admin") {
         navigate("/admin/dashboard");
      } else {
         navigate("/dashboard");
      }

    } catch (error) {
      console.error("Login error:", error);
      alert(error.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage: "url('/images/campus-bg.jpg')",
        backgroundColor: "rgba(0, 0, 0, 0.4)",

        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          backdropFilter: "blur(15px)",
          background: "rgba(255, 255, 255, 0.25)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          borderRadius: "16px",
          padding: "40px",
          width: "380px",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.3)",
          color: "#fff",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#fff",
            marginBottom: "25px",
            textShadow: "1px 1px 4px rgba(0,0,0,0.4)",
          }}
        >
          🎓 Campus Management Login
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px" }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                outline: "none",
                background: "rgba(255,255,255,0.9)",
                color: "#333",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                outline: "none",
                background: "rgba(255,255,255,0.9)",
                color: "#333",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "#185a9d",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#12467d")}
            onMouseOut={(e) => (e.target.style.background = "#185a9d")}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={{ marginTop: "20px", textAlign: "center" }}>
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{
              color: "#ffcc00",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
