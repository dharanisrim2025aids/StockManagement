
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                'http://localhost:3500/register',
                {
                    email,
                    password
                }
            );

            alert(response.data.message);

            setEmail('');
            setPassword('');

            navigate('/login');

        } catch (err) {
            alert(
                err.response?.data?.message ||
                'Registration Failed'
            );
        }
    };

    return (
        <div className="auth-container">

            <form onSubmit={handleRegister}>

                <h2>Student / User Registration</h2>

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
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;
