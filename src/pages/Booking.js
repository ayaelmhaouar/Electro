import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './Booking.css';

function Booking({ isLoggedIn }) {
  const location = useLocation();
  const navigate = useNavigate();

  const { pcName, pcPrice, pcImage } = location.state || {}; 
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [error, setError] = useState(false);

  const handleConfirmBooking = () => {
    if (!pcName || !pcImage) {
      setError(true);  
    } else {
      setBookingConfirmed(true);  
      navigate("/payment");  
    }
  };

  return (
    <div className="page pc">
      {/* Navbar */}
      <nav style={{ backgroundColor: "#003580", padding: "10px 0" }}>
        <ul style={{ display: "flex", justifyContent: "center", listStyle: "none", margin: 0, padding: 0 }}>
          <li style={{ margin: "0 15px" }}>
            <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Accueil</Link>
          </li>
          <li style={{ margin: "0 15px" }}>
            <Link to="/pc" style={{ color: "white", textDecoration: "none" }}>Nos PC</Link>
          </li>
          <li style={{ margin: "0 15px" }}>
            <Link to="/booking" style={{ color: "white", textDecoration: "none" }}>Booking</Link>
          </li>
          <li style={{ margin: "0 15px" }}>
            <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
          </li>
          
          
        </ul>
      </nav>

      <div className="booking-container">
        {!bookingConfirmed ? (
          <div className="booking-details">
            <h2>Booking Details</h2>
            {error && <p style={{ color: 'red' }}>Please select a PC before confirming your booking.</p>} 
            <p><strong>PC Name:</strong> {pcName || 'No PC selected'}</p>
            <p><strong>Price:</strong> {pcPrice || 'N/A'} MAD</p>

            {pcImage && (
              <img
                src={pcImage}
                alt={pcName}
                style={{ display: 'block', margin: '0 auto', maxWidth: '100%', height: 'auto' }}
              />
            )}

            <button onClick={handleConfirmBooking} className="confirm-button">
              Confirm Booking
            </button>
          </div>
        ) : (
          <div className="confirmation-message">
            <h3>Your booking has been confirmed!</h3>
            <p>Thank you for booking with Electro.</p>
            <button onClick={() => navigate('/')} className="back-button">
              Go Back to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;
