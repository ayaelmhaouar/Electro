
  import React from "react";
  import { Link } from "react-router-dom"; 
  
  function Pc() {
   
          
    
     
 const pc = [
  { id: 1, name: "hp", image: "/images/hp1.jpeg", price: "$1000" },
  { id: 2, name: "hp", image: "/images/hp.jpeg", price: "$1200" },
  { id: 3, name: "hp", image: "/images/hpp.jpeg", price: "$9000" },
   { id: 4, name: "iphone", image: "/images/iph.jpeg", price: "$1000" },
  { id: 5, name: "iphone", image: "/images/iphon.jpeg", price: "$1200" },
  { id: 6, name: "iphone", image: "/images/iphone.jpeg", price: "$9000" },
];
return(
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

      <div className="pc" style={{ padding: "20px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Nos pc</h1>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)", 
            gap: "20px", 
          }}
        >
          {pc.map((pc) => (
            <div
              key={pc.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              }}
            >
              
              <img
                src={pc.image}
                alt={pc.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />
             
              <div style={{ padding: "15px", textAlign: "center" }}>
               <h3 style={{ margin: "10px 0" }}>{pc.name}</h3>
             <p style={{ margin: "10px 0", color: "#777" }}>{pc.price}</p>

                <Link 
                  to="/booking" 
                  state={{ pcName: pc.name, pcPrice: pc.price, pcImage: pc.image }}
                >
                  <button
                    style={{
                      backgroundColor: "#003580",
                      color: "white",
                      border: "none",
                      padding: "10px 20px",
                      fontSize: "1rem",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Réserver maintenant
                  </button>
                </Link>
              </div> 
            </div>
          ))}
        </div>
      </div>
    );
            </div>
);

  }
  
  export default Pc;
  
