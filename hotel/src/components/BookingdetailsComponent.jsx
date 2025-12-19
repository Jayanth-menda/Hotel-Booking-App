import { useLocation, useNavigate } from "react-router-dom";
import "../css/BookingdetailsComponent.css";
import { useState, useEffect } from "react";

function BookingdetailsComponent() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
  hotelName = "",
  firstName = "",
  lastName = "",
  amount = 0,
  checkin = "",
  checkout = "",
  adult = 0,
  child = 0,
  numDays = 1,
  email: initialEmail = "",
  mobile: initialMobile = "",
} = location.state || {};



const [days, setDays] = useState(numDays);
const [customerName, setCustomerName] = useState(`${firstName} ${lastName}`.trim());
const [email, setEmail] = useState(initialEmail);
const [mobile, setMobile] = useState(initialMobile);
const [totalAmount, setTotalAmount] = useState(amount * numDays);

 
  useEffect(() => {
    const validDays = Number(days) > 0 ? Number(days) : 0;
    setTotalAmount(amount * validDays);
  }, [days, amount]);

  const handleDaysChange = (e) => {
    const value = e.target.value;
    setDays(value === "" || Number(value) <= 0 ? 1 : Number(value));
  };

 
  const handleProceed = () => {
    navigate("/proceed", {
      state: {
        hotelName,
        numDays: days,
        email,
        mobile,
        amount: totalAmount,
        checkin,
        checkout,
        firstName,
        lastName,
        adult,
        child,
      },
    });
  };

  return (
    <div className="booking-details-container">
      <h1>Booking Details</h1>

      <form className="booking-form">
        <label>
          Hotel Name:
          <input type="text" value={hotelName} readOnly />
        </label>

        <label>
          Customer Name:
          <input
            type="text"
            placeholder="Enter your name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </label>

        <label>
          Mobile Number:
          <input
            type="text"
            placeholder="Enter your mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label>
          No. of Days:
          <input
            type="number"
            placeholder="Enter number of days"
            value={days}
            onChange={handleDaysChange}
            min="1"
          />
        </label>

        <label>
          Total Amount:
          <input type="text" value={totalAmount} readOnly />
        </label>

        <div className="button-group">
          <button type="button" className="cancel-btn" onClick={() => navigate("/search")}>
            Cancel
          </button>
          <button type="button" className="proceed-btn" onClick={handleProceed}>
            Proceed to Pay
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingdetailsComponent;
