import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";

const COLORS = ["#185a9d", "#43cea2", "#ffb347", "#ffcc00", "#ff6347", "#8e44ad"];

const AdminAnalytics = () => {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/analytics/overview", {
  headers: { Authorization: `Bearer ${token}` },
});

        setData(res.data);
      } catch (err) {
        console.error("Analytics fetch error:", err?.response?.data || err.message);
        alert("Not authorized or analytics error");
      }
    };
    fetchAnalytics();
  }, [token]);

  if (!data) return <h2 style={{ textAlign: "center" }}>Loading analytics...</h2>;

  return (
    <div style={{ minHeight: "100vh", background: "#f7f9fb", padding: "32px", fontFamily: "Poppins, sans-serif" }}>
      <h1 style={{ marginBottom: 24, color: "#333" }}>📊 Smart Admin Dashboard</h1>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KpiCard title="Students" value={data.totals.totalStudents} />
        <KpiCard title="Teachers" value={data.totals.totalTeachers} />
        <KpiCard title="Admins" value={data.totals.totalAdmins} />
        <KpiCard title="Stud/Teach Ratio" value={data.ratio} />
      </div>

      {/* Growth Card */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={card}>
          <h3 style={h3}>Weekly Registration Growth</h3>
          <p style={{ fontSize: 28, fontWeight: 700, color: data.growthRate >= 0 ? "#2ecc71" : "#e74c3c" }}>
            {data.growthRate}%
          </p>
          <p style={{ color: "#666" }}>
            {data.growthRate >= 0 ? "Increase vs last week" : "Decrease vs last week"}
          </p>
        </div>

        {/* Department Distribution */}
        <div style={card}>
          <h3 style={h3}>Department Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={data.departmentData} dataKey="count" nameKey="_id" outerRadius={100} label>
                {data.departmentData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Registrations */}
      <div style={card}>
        <h3 style={h3}>Daily Registrations (last 30 days)</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data.dailyRegistrations}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="_id" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" name="Registrations" fill="#185a9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* At-Risk Students */}
      <div style={{ ...card, marginTop: 24 }}>
        <h3 style={h3}>⚠️ At-Risk Students (Attendance &lt; 75%)</h3>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Name</th>
              <th style={th}>Email</th>
              <th style={th}>Department</th>
              <th style={th}>Avg Attendance</th>
            </tr>
          </thead>
          <tbody>
            {data.atRisk.length === 0 ? (
              <tr><td colSpan="4" style={td}>No at-risk students 🎉</td></tr>
            ) : (
              data.atRisk.map((s) => (
                <tr key={s.studentId}>
                  <td style={td}>{s.name}</td>
                  <td style={td}>{s.email}</td>
                  <td style={td}>{s.department}</td>
                  <td style={{ ...td, color: "#e67e22", fontWeight: 600 }}>{s.avgAttendance}%</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const card = {
  background: "#fff",
  borderRadius: 12,
  padding: 20,
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
};

const h3 = { marginBottom: 12, color: "#333" };

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  textAlign: "left",
  padding: "12px",
  background: "#185a9d",
  color: "#fff",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #eee",
};

const KpiCard = ({ title, value }) => (
  <div style={card}>
    <h3 style={{ ...h3, color: "#185a9d" }}>{title}</h3>
    <p style={{ fontSize: 28, fontWeight: 700 }}>{value}</p>
  </div>
);

export default AdminAnalytics;
