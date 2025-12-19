import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import qr from "../Images/Qrimage.jpg";
import "../css/QrComponent.css";

function QrComponent() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state || {};
  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    try {
      setLoading(true);
      console.log("Booking data being sent:", bookingData);


      const payload = {
        hotelName: bookingData.hotelName,
        firstName: bookingData.firstName,  
        lastName: bookingData.lastName,   
        email: bookingData.email,
        mobile: bookingData.mobile,
        numDays: bookingData.numDays,
        amount: bookingData.amount,
        checkin: bookingData.checkin,
        checkout: bookingData.checkout,
        adult: bookingData.adult,
        child: bookingData.child,
      };

      const response = await axios.post("http://127.0.0.1:8000/api/book/", payload);

      alert(response.data.message || "Booking Successful!");
      navigate("/paymentqrcode");
    } catch (error) {
      console.error("Booking failed:", error.response || error);
      alert(
        error.response?.data?.error ||
          "Booking failed! Please check your server or input details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="qr-container">
      <h1>Scan to Pay</h1>
      <img src={qr} alt="QR Code" className="qr-image" />

      <button onClick={handleBook} disabled={loading}>
        {loading ? "Processing..." : "Book"}
      </button>
    </div>
  );
}

export default QrComponent;
