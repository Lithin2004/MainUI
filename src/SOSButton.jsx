import React from 'react';
import './SOSButton.css';

const SOSButton = () => {
    const handleSOSClick = () => {
        // Placeholder for actual SOS logic
        const confirmSOS = window.confirm("Are you sure you want to trigger the SOS Emergency Alert?");
        if (confirmSOS) {
            alert("Emergency Services have been notified. Help is on the way.");
        }
    };

    return (
        <div className="sos-button-container">
            <button className="sos-button" onClick={handleSOSClick}>
                SOS
            </button>
            <span className="sos-label">Emergency</span>
        </div>
    );
};

export default SOSButton;
