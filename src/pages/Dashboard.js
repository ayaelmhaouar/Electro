import React, { useState } from "react";
import { Link } from "react-router-dom";
import './Dashboard.css';

function Dashboard() {
  const [pcName, setPcName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [pcList, setPcList] = useState([
    { name: "Pc", price: 100, image: "iphone.jpg" },
    { name: "Pc", price: 150, image: "hp.jpg" },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pcName && price && image) {
      const newPc = { name: pcName, price: parseInt(price), image: URL.createObjectURL(image) };
      setPcList([...pcList, newPc]);
      setPcName("");
      setPrice("");
      setImage(null);
    }
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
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

      {/* Dashboard Content */}
      <div className="dashboard-container">
        <h1 className="dashboard-header">Admin Dashboard</h1>

        <form className="dashboard-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="pcName">Nom du Pc</label>
            <input
              type="text"
              name="pcName"
              id="pcName"
              value={pcName}
              onChange={(e) => setPcName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Prix (MAD)</label>
            <input
              type="number"
              name="price"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Pc Image</label>
            <input
              type="file"
              name="image"
              id="image"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {image && (
            <div className="image-preview">
              <h4>Prévisualisation de l'image :</h4>
              <img src={URL.createObjectURL(image)} alt="Pc" width="200" />
            </div>
          )}

          <button type="submit" className="btn-add-pc">Ajouter Pc</button>
        </form>

        <h2 className="pc-list-header">Liste des Pc</h2>
        <ul className="pc-list">
          {pcList.map((pc, index) => (
            <li key={index} className="pc-item">
              <img src={pc.image} alt={pc.name} width="100" />
              {pc.name} - {pc.price} MAD
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
