import React, { useEffect, useState } from "react";
import axios from "axios";
import '../css/HotelListComponent.css'
import { useNavigate } from "react-router-dom";
function HotelListComponent() {
  const navigate=useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/hotels/")
      .then((response) => {
        setHotels(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching hotels:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading hotels...</h2>;

  return (
    <div className="hotel-list">
      <h1>Available Hotels</h1>
      <table className="hotel-table">
          <tr>
            <th>Image</th>
            <th>Hotel Name</th>
            <th>Cost per Night (₹)</th>
            <th>Available Rooms</th>
            <th>Remove</th>
            <th>Update</th>
          </tr>
        <tbody>
          {hotels.map((hotel) => (
            <tr key={hotel.id}>
              <td>
                <img 
                  src={`http://127.0.0.1:8000${hotel.pic}`} 
                  alt={hotel.hname} 
                  className="hotel-table-image"
                />
              </td>
              <td>{hotel.hname}</td>
              <td>{hotel.cost}</td>
              <td>{hotel.hrooms}</td>
              <td onClick={() => navigate(`/delete/${hotel.id}`)}>Remove</td>
              <td onClick={() => navigate(`/update/${hotel.id}`)}>Update</td>
              </tr>
          ))}
        </tbody>
      </table>
      <button className="back" onClick={()=>navigate('/dashboard')}>BACK TO HOME</button>
    </div>
  );
}

export default HotelListComponent;

