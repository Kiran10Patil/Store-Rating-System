import { useEffect, useState } from "react";
import API from "../services/api";

function OwnerDashboard() {
  const [data, setData] = useState({
    storeName: "",
    averageRating: 0,
    totalRatings: 0,
    users: [],
  });

  useEffect(() => {
    fetchOwnerDashboard();
  }, []);

  const fetchOwnerDashboard = async () => {
    try {
      const res = await API.get("/owner/dashboard");
      setData(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load owner dashboard");
    }
  };

  return (
    <div>
      <h1>Store Owner Dashboard</h1>

      <h2>Store: {data.storeName}</h2>

      <h3>
        Average Rating: {data.averageRating}
      </h3>

      <h3>
        Total Ratings: {data.totalRatings}
      </h3>

      <h2>Users Who Rated</h2>

      {data.users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Rating: {user.rating}</p>
        </div>
      ))}
    </div>
  );
}

export default OwnerDashboard;