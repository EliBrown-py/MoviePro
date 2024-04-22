import React from 'react';
import LoginForm from '../../components/LoginForm/LoginForm.js';

export default function LoginPage({ setIsLoggedIn }) {
    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    return (
        <LoginForm onLogin={handleLogin} />
    );
}
