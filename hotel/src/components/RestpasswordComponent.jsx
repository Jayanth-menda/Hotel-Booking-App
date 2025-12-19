import '../css/RestpasswordComponent.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

function RestpasswordComponent() {
  const navigate = useNavigate();
  const location = useLocation();

  // You can pass user email or ID via location.state
  const email = location.state?.email || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleReset = async () => {
    if (!password || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/reset-password/', {
        email,
        password,
      });

      if (response.status === 200) {
        alert('Password reset successfully!');
        navigate('/login');
      }
    } catch (error) {
      console.error(error);
      alert('Error resetting password');
    }
  };

  return (
    <div className="restpasswordcomponent">
      <h2>Reset Password</h2>
      <label>
        New password:
        <input
          type="password"
          name="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <br />
      <label>
        Confirm password:
        <input
          type="password"
          name="confirmPassword"
          placeholder="Re-enter the password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </label>
      <br />
      <button onClick={handleReset}>Set Password</button>
    </div>
  );
}

export default RestpasswordComponent;
