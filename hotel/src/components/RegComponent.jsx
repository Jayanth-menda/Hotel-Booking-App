import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/regcomponent.css';

function RegComponent() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    mobile: '',
    aadhar: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  const validate = () => {
    let tempErrors = {};

    if (!formData.fname.trim()) tempErrors.fname = 'First name is required';
    if (!formData.lname.trim()) tempErrors.lname = 'Last name is required';
    if (!/^[6-9]\d{9}$/.test(formData.mobile)) tempErrors.mobile = 'Enter a valid 10-digit mobile number';
    if (!/^\d{12}$/.test(formData.aadhar)) tempErrors.aadhar = 'Enter a valid 12-digit Aadhar number';
    if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = 'Enter a valid email';
    if (formData.password.length < 6) tempErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword)
      tempErrors.confirmPassword = 'Passwords do not match';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/register/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
          alert('Registration successful! Please login.');
          navigate('/login');
        } else {
          if (data.message && data.message.includes('already exists')) {
            alert('User already exists! Please go to Login page.');
            navigate('/login');
          } else {
            alert(data.message || 'Registration failed. Try again.');
          }
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Something went wrong. Please try again.');
      }
    }
  };

  return (
    <div>
      <button className='adminlog' onClick={() => navigate('/admin')}>Admin Login</button>
      <button className='login' onClick={() => navigate('/login')}>Login</button>

      <div className="regcomponent">
        <h2>Registration Form</h2>
        <form onSubmit={handleSubmit}>
          <label>
            First Name:
            <input type="text" name="fname" placeholder="Enter first name" value={formData.fname} onChange={handleChange} />
          </label>
          <p className="error">{errors.fname}</p>

          <label>
            Last Name:
            <input type="text" name="lname" placeholder="Enter last name" value={formData.lname} onChange={handleChange} />
          </label>
          <p className="error">{errors.lname}</p>

          <label>
            Mobile Number:
            <input type="tel" name="mobile" placeholder="Enter mobile number" value={formData.mobile} onChange={handleChange} />
          </label>
          <p className="error">{errors.mobile}</p>

          <label>
            Aadhar Number:
            <input type="text" name="aadhar" placeholder="Enter Aadhar number" value={formData.aadhar} onChange={handleChange} />
          </label>
          <p className="error">{errors.aadhar}</p>

          <label>
            Email ID:
            <input type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} />
          </label>
          <p className="error">{errors.email}</p>

          <label>
            Password:
            <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} />
          </label>
          <p className="error">{errors.password}</p>

          <label>
            Confirm Password:
            <input type="password" name="confirmPassword" placeholder="Re-enter password" value={formData.confirmPassword} onChange={handleChange} />
          </label>
          <p className="error">{errors.confirmPassword}</p>

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default RegComponent;
