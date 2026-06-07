import { useEffect, useState } from "react";
import API from "../services/api";

function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await API.get("/stores");
      setStores(res.data.stores);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRatingChange = (storeId, value) => {
    setRatings({
      ...ratings,
      [storeId]: value,
    });
  };

  const submitRating = async (storeId) => {
    try {
      await API.post("/ratings", {
        storeId,
        rating: Number(ratings[storeId]),
      });

      alert("Rating submitted successfully");
      fetchStores();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to submit rating"
      );
    }
  };

  return (
    <div>
      <h1>User Dashboard</h1>

      <h2>Stores</h2>

      {stores.map((store) => (
        <div
          key={store.id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{store.name}</h3>

          <p>{store.address}</p>

          <p>
            Average Rating: {store.averageRating}
          </p>

          <input
            type="number"
            min="1"
            max="5"
            placeholder="Rate 1-5"
            value={ratings[store.id] || ""}
            onChange={(e) =>
              handleRatingChange(
                store.id,
                e.target.value
              )
            }
          />

          <button
            onClick={() =>
              submitRating(store.id)
            }
          >
            Submit Rating
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserDashboard;