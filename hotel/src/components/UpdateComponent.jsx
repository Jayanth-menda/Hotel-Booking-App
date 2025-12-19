import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../css/UpdateComponent.css";

function UpdateComponent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [hotel, setHotel] = useState({
    hname: "",
    cost: "",
    hrooms: "",
    pic: null,
  });

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/update/${id}/`)
      .then((response) => {
        setHotel({
          hname: response.data.hname,
          cost: response.data.cost,
          hrooms: response.data.hrooms,
          pic: null, // don’t set the existing image directly
        });
      })
      .catch((error) => {
        console.error("Error fetching hotel details:", error);
      });
  }, [id]);

  const handleChange = (e) => {
    setHotel({ ...hotel, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setHotel({ ...hotel, pic: e.target.files[0] });
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("hname", hotel.hname);
      formData.append("cost", hotel.cost);
      formData.append("hrooms", hotel.hrooms);
      if (hotel.pic instanceof File) {
        formData.append("pic", hotel.pic);
      }

      await axios.put(`http://127.0.0.1:8000/api/update/${id}/`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Hotel updated successfully!");
      navigate("/remove");
    } catch (error) {
      console.error("Error updating hotel:", error.response?.data || error);
      alert("Failed to update hotel. Check the console for details.");
    }
  };

  return (
    <div className="update-container">
      <h1>Update Hotel Details</h1>

      <label>
        Hotel Name
        <input
          type="text"
          name="hname"
          value={hotel.hname}
          onChange={handleChange}
        />
      </label>

      <label>
        Cost per Night (₹)
        <input
          type="number"
          name="cost"
          value={hotel.cost}
          onChange={handleChange}
        />
      </label>

      <label>
        Number of Rooms
        <input
          type="number"
          name="hrooms"
          value={hotel.hrooms}
          onChange={handleChange}
        />
      </label>

      <label>
        Upload New Image
        <input type="file" name="pic" onChange={handleFileChange} />
      </label>

      <div className="update-buttons">
        <button onClick={handleUpdate}>UPDATE</button>
        <button onClick={() => navigate("/remove")}>Cancel</button>
      </div>
    </div>
  );
}

export default UpdateComponent;
