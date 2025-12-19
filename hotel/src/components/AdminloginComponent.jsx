import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminloginComponent() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
        // Example login logic
        if (email === 'admin@gmail.com' && password === 'admin123') {
            navigate('/dashboard'); 
        } else {
            setError('Invalid email or password');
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

export default AdminloginComponent;
