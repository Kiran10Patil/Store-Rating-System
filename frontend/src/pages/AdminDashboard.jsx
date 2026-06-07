import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await API.get("/admin/dashboard");
      setStats(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load dashboard");
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <div
        style={{
          border: "1px solid black",
          padding: "20px",
          margin: "10px",
        }}
      >
        <h3>Total Users: {stats.totalUsers}</h3>
        <h3>Total Stores: {stats.totalStores}</h3>
        <h3>Total Ratings: {stats.totalRatings}</h3>
      </div>
    </div>
  );
}

export default AdminDashboard;