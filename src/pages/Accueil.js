import React from "react";
import { Link } from "react-router-dom";

function Accueil() {

  return (
     <div className="page pc">
        {/* Navbar */}
              <nav style={{ backgroundColor: "#003580", padding: "10px 0" }}>
                <ul style={{ display: "flex", justifyContent: "center", listStyle: "none", margin: 0, padding: 0 }}>
                  <li style={{ margin: "0 15px" }}>
                    <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Accuiel</Link>
                  </li>
                  <li style={{ margin: "0 15px" }}>
                    <Link to="/pc" style={{ color: "white", textDecoration: "none" }}>Nos pc</Link>
                  </li>
                  <li style={{ margin: "0 15px" }}>
                    <Link to="/booking" style={{ color: "white", textDecoration: "none" }}>Booking</Link>
                  </li>
                  <li style={{ margin: "0 15px" }}>
                    <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
                  </li>
                 
                 
                </ul>
              </nav>
              

      {/* Header with image and welcome text */}
      <header
        style={{
          backgroundImage: "url('/images/home-image.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            textShadow: "2px 2px 5px rgba(0, 0, 0, 0.7)",
            color:"#003580" ,
          }}
        >
         Bienvenue à Electro
        </h1>
        <Link to="/pc">
          <button
            style={{
              backgroundColor: "#003580",
              color: "white",
              border: "none",
              padding: "10px 20px",
              fontSize: "1.2rem",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "20px",
              textTransform: "uppercase",
            }}
          >
             Réserver maintenant
          </button>
        </Link>
      </header>

      {/* Pourquoi choisir */}
      <section
        style={{
          backgroundColor: "#003580",
          color: "white",
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>
          Pourquoi acheter son PC chez Electro ?
        </h2>
        <p
          style={{
            fontSize: "1.2rem",
            lineHeight: "1.8",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
         Electro est le choix idéal pour acheter votre PC grâce à sa large gamme de produits de qualité,
          ses prix compétitifs et son service client fiable. Que vous cherchiez un ordinateur pour le travail, les études ou les jeux,
          Electro vous garantit un bon rapport qualité-prix, une livraison rapide et un service après-vente efficace.
        </p>
      </section>
        </div>
      
  );
}

export default Accueil;
