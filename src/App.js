import React, { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Accueil from './pages/Accueil'; 

import Pc from "./pages/Pc";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Payment from "./pages/Payment";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setAdmin] = useState(false); 

  useEffect(() => {
    const loggedInStatus = localStorage.getItem("loggedIn");
    if (loggedInStatus === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const router = createBrowserRouter(
    [
      { path: "/", element: <Accueil /> },       
      { path: "/pc", element: <Pc /> },
      { path: "/booking", element: <Booking isLoggedIn={isLoggedIn} /> },
      { path: "/login", element: <Login setIsLoggedIn={setIsLoggedIn} setAdmin={setAdmin} /> },
      { path: "/dashboard", element: <Dashboard /> }, 
      {path:"/payment", element:<Payment />},

    ],
    {
      future: {
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      },
    }
  );

  return <RouterProvider router={router} />;
}

export default App;
