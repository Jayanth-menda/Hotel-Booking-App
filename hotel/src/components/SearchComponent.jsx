import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/SearchComponent.css";
import tajkrish from "../Images/taj.jpg";
import btroom from "../Images/Boat room 25000.jpg";
import cproom from "../Images/couple room 10000.jpg";
import room75 from "../Images/room 7500.jpg";

function SearchComponent() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [hotels, setHotels] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Added loading state

  const handleSearch = async () => {
    if (!query.trim()) {
      setSearched(false);
      setHotels([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/search-hotels/?q=${query}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch hotels");
      }

      const data = await response.json();
      setHotels(data);
      setSearched(true);
    } catch (error) {
      console.error("Error fetching hotels:", error);
      alert("Error fetching hotels. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="searchcomponent">
      <img src={tajkrish} alt="Taj Hotel" className="background-img" />

      <div className="search-box">
        <button className="logout" onClick={() => navigate("/")}>
          Logout
        </button>
        <input
          type="text"
          placeholder="Search hotels..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()} // Press Enter to search
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="pic-container">
        {loading ? (
          <p style={{ color: "white", fontSize: "18px" }}>Loading...</p>
        ) : !searched ? (
          <>
            {/* Default Hotels */}
            <div
              className="pic"
              onClick={() =>
                navigate("/booking", {
                  state: { hotelName: "Boat Room", amount: 25000 },
                })
              }
            >
              <img src={btroom} alt="Boat Room" />
              <div className="room-details">
                <h3>Boat Room</h3>
                <p>₹25,000 / perday</p>
              </div>
            </div>

            <div
              className="pic"
              onClick={() =>
                navigate("/booking", {
                  state: { hotelName: "Couple Room", amount: 10000 },
                })
              }
            >
              <img src={cproom} alt="Couple Room" />
              <div className="room-details">
                <h3>Couple Room</h3>
                <p>₹10,000 / perday</p>
              </div>
            </div>

            <div
              className="pic"
              onClick={() =>
                navigate("/booking", {
                  state: { hotelName: "Standard Room", amount: 7500 },
                })
              }
            >
              <img src={room75} alt="Standard Room" />
              <div className="room-details">
                <h3>Standard Room</h3>
                <p>₹7,500 / perday</p>
              </div>
            </div>
          </>
        ) : hotels.length > 0 ? (
          // ✅ Display Search Results
          hotels.map((hotel) => (
            <div
              key={hotel.id}
              className="pic"
              onClick={() =>
                navigate("/booking", {
                  state: {
                    hotelName: hotel.hname || hotel.name,
                    amount: hotel.cost,
                  },
                })
              }
            >
              {hotel.hpic ? (
                <img
                  src={`http://127.0.0.1:8000${hotel.hpic}`}
                  alt={hotel.hname || hotel.name}
                />
              ) : (
                <div className="no-image">No Image</div>
              )}
              <div className="room-details">
                <h3>{hotel.hname || hotel.name}</h3>
                <p>₹{hotel.cost} / perday</p>
                <small>Available rooms: {hotel.hrooms || hotel.rooms}</small>
              </div>
            </div>
          ))
        ) : (
          <p style={{ marginTop: "20px", color: "gray" }}>No hotels found.</p>
        )}
      </div>
    </div>
  );
}

export default SearchComponent;
