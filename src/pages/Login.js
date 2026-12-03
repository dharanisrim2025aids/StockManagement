
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                'http://localhost:3500/login',
                {
                    email,
                    password
                }
            );

            alert(response.data.message);

            localStorage.setItem('isLoggedIn', 'true');

            navigate('/');

        } catch (err) {
            alert(
                err.response?.data?.message ||
                'Login Failed'
            );
        }
    };

    return (
        <div className="auth-container">

            <form onSubmit={handleLogin}>

                <h2>Stock Management Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account?{' '}
                    <Link to="/register">Register</Link>
                </p>

            </form>

        </div>
    );
}

export default Login;
