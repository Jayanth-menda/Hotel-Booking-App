import '../css/logincomponent.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function LoginComponent() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            setError('Please enter email and password');
            return;
        }

        try {
            const response = await fetch('http://127.0.0.1:8000/api/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (data.status === 'success') {
                navigate('/search'); // ✅ Navigate only after successful login
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError('Something went wrong. Try again.');
        }
    };

    return (
        <div className="logincomponent">
            <h2>Login</h2>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <div className="form-group">
                <label>
                    Email ID:
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>
            </div>

            <div className="form-group">
                <label>
                    Password:
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>
            </div>
            <button className="but" onClick={handleLogin}>
                Login
            </button>
            <br />

            <a
                href="#"
                onClick={(e) => {
                    e.preventDefault();
                    navigate('/forgot');
                }}
            >
                <u>Forgotten password?</u>
            </a>
        </div>
    );
}

export default LoginComponent;
