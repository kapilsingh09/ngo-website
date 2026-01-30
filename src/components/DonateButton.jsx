import React from 'react';
import { useNavigate } from 'react-router-dom';

const DonateButton = ({ className = '' }) => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate('/donate')}
            className={`btn-secondary flex items-center space-x-2 ${className}`}
        >
            <span>❤️</span>
            <span>Donate Now</span>
        </button>
    );
};

export default DonateButton;
