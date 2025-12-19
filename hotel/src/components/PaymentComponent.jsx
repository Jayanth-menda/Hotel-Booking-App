import "../css/PaymentComponent.css";
import { useNavigate, useLocation } from "react-router-dom";

function PaymentComponent() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    hotelName = "",
    numDays = 1,
    firstName = "",
    lastName = "",
    email = "",
    mobile = "",
    amount = 0,
    checkin = "",
    checkout = "",
    adult = 0,
    child = 0,
  } = location.state || {};

  const handleGenerateQR = () => {
    navigate("/Qr", {
      state: {
        hotelName,
        numDays,
        email,
        mobile,
        amount,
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
    <div className="payment-container">
      <h1 className="payment-title">Payment</h1>
      <button className="qr-button" onClick={handleGenerateQR}>
        Generate QR Code
      </button>
    </div>
  );
}

export default PaymentComponent;
