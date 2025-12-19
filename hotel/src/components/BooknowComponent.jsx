import "../css/BooknowComponent.css";
import { useNavigate, useLocation } from "react-router-dom";

function BooknowComponent() {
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

  const handleYes = () => {
    navigate("/detail", {
      state: {
        hotelName,
        numDays,
        coname: `${firstName} ${lastName}`.trim(),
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

  const handleNo = () => navigate("/search");

  return (
    <div className="booknow-container">
      <h1>BOOK NOW</h1>
      <label className="booknow-label">
        Are you sure you want to book this hotel?
      </label>

      <div className="booknow-buttons">
        <button type="button" className="yes-btn" onClick={handleYes}>
          YES
        </button>
        <button type="button" className="no-btn" onClick={handleNo}>
          NO
        </button>
      </div>
    </div>
  );
}

export default BooknowComponent;
