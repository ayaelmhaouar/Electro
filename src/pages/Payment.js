import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Payment.css"; 
import visaImage from "../assets/visa.jpg";
import masterCardImage from "../assets/mastercard.jpg";
import paypalImage from "../assets/paypal.jpg";

function Payment() {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleCardSelection = (card) => {
    setSelectedCard(card);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    alert("Payment submitted successfully!");
  };

  return (
    <>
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

      {/* Payment Section */}
      <div className="payment-container">
        <h2>Choisissez votre mode de paiement</h2>
        <div className="card-options">
          <img
            src={visaImage}
            alt="Visa"
            className={`card-image ${selectedCard === "Visa" ? "selected" : ""}`}
            onClick={() => handleCardSelection("Visa")}
          />
          <img
            src={masterCardImage}
            alt="MasterCard"
            className={`card-image ${selectedCard === "MasterCard" ? "selected" : ""}`}
            onClick={() => handleCardSelection("MasterCard")}
          />
          <img
            src={paypalImage}
            alt="PayPal"
            className={`card-image ${selectedCard === "PayPal" ? "selected" : ""}`}
            onClick={() => handleCardSelection("PayPal")}
          />
        </div>

        {selectedCard && (
          <form className="payment-form" onSubmit={handlePayment}>
            <h3>Enter your {selectedCard} details</h3>
            {selectedCard !== "PayPal" ? (
              <>
                <div>
                  <label>Numéro de carte:</label>
                  <input type="text" placeholder="Enter card number" required />
                </div>
                <div>
                  <label>Date d'expiration:</label>
                  <input type="text" placeholder="MM/YY" required />
                </div>
                <div>
                  <label>CVV:</label>
                  <input type="text" placeholder="Enter CVV" required />
                </div>
              </>
            ) : (
              <div>
                <label>PayPal Email:</label>
                <input type="email" placeholder="Enter your PayPal email" required />
              </div>
            )}
            <button type="submit" className="submit-button">
              Payer maintenant
            </button>
          </form>
        )}
      </div>
    </>
  );
}

export default Payment;
