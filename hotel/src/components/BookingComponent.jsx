import '../css/BookingComponent.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function BookingComponent() {
  const location = useLocation();
  const navigate = useNavigate();
  const hotelName = location.state?.hotelName || '';
  const amount=location.state?.amount ||0;

  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [numDays, setNumDays] = useState(0);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [adult, setAdult] = useState('');
  const [child, setChild] = useState('');

  const [errors, setErrors] = useState({});

  const calculateDays = (checkinDate, checkoutDate) => {
    if (checkinDate && checkoutDate) {
      const start = new Date(checkinDate);
      const end = new Date(checkoutDate);
      const diffTime = end - start;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      setNumDays(diffDays > 0 ? diffDays : 0);
    } else {
      setNumDays(0);
    }
  };

  const handleCheckinChange = (e) => {
    setCheckin(e.target.value);
    calculateDays(e.target.value, checkout);
  };

  const handleCheckoutChange = (e) => {
    setCheckout(e.target.value);
    calculateDays(checkin, e.target.value);
  };

  const validate = () => {
    const newErrors = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";

    if (!mobile.trim()) newErrors.mobile = "Mobile number is required";
    else if (!/^\d{10}$/.test(mobile)) newErrors.mobile = "Enter a valid 10-digit number";

    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Enter a valid email";

    if (!checkin) newErrors.checkin = "Check-in date is required";
    if (!checkout) newErrors.checkout = "Check-out date is required";
    if (numDays <= 0) newErrors.numDays = "Check-out must be after check-in";

    if (!adult || adult < 1) newErrors.adult = "At least 1 adult required";
    if (child < 0) newErrors.child = "Child cannot be negative";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookNow = () => {
    if (validate()) {
      navigate('/now', { state: { hotelName, numDays, firstName, lastName, mobile, email,checkin,checkout,adult,child,amount } });
    }
  };

  return (
    <div className="booking-container">
      <h1>Booking Page</h1>

      <label>
        Hotel Name:
        <input type="text" value={hotelName} readOnly name='hotelName'/>
      </label>

      <label>
        First Name:
        <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} name='firstName' />
        {errors.firstName && <span className="error">{errors.firstName}</span>}
      </label>

      <label>
        Last Name:
        <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} name='lastName' />
        {errors.lastName && <span className="error">{errors.lastName}</span>}
      </label>

      <label>
        Mobile Number:
        <input type="text" value={mobile} onChange={(e) => setMobile(e.target.value)} name='mobile'/>
        {errors.mobile && <span className="error">{errors.mobile}</span>}
      </label>

      <label>
        Email:
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} name='email' />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>

      <label>
        Check-in:
        <input type="date" value={checkin} onChange={handleCheckinChange} name='checkin'/>
        {errors.checkin && <span className="error">{errors.checkin}</span>}
      </label>

      <label>
        Check-out:
        <input type="date" value={checkout} onChange={handleCheckoutChange} name='checkout'/>
        {errors.checkout && <span className="error">{errors.checkout}</span>}
      </label>

      <label>
        Total Days:
        <input type="text" value={numDays} readOnly name='numdays' />
        {errors.numDays && <span className="error">{errors.numDays}</span>}
      </label>

      <label>
        Adult:
        <input type="number" value={adult} onChange={(e) => setAdult(e.target.value)} name='adult'/>
        {errors.adult && <span className="error">{errors.adult}</span>}
      </label>

      <label>
        Child:
        <input type="number" value={child} onChange={(e) => setChild(e.target.value)} name='child' />
        {errors.child && <span className="error">{errors.child}</span>}
      </label>
      <label>
        Amount Per Day:
        <input type="text" value={amount} readOnly name='amount' />
      </label>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
        <button onClick={() => navigate('/search')}>Cancel</button>
        <button onClick={handleBookNow}>Book Now</button>
      </div>
    </div>
  );
}

export default BookingComponent;
