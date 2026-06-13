import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFoundPage.css'; 

function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className="not-found-container">
            <div className="not-found-circle">
                <h1 className="not-found-title">404</h1>
            </div>
            
            <h2 className="not-found-subtitle">Page not found</h2>
            <p className="not-found-text">
                Sorry, we couldn't find the page you're looking for.
            </p>
            
            <button className="back-home-button" onClick={() => navigate('/')}>
                Back to home
            </button>
        </div>
    );
}

export default NotFoundPage;