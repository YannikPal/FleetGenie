import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/inventory";
import ManageFleet from "./pages/ManageFleet";
import Login from "./pages/Login";
import "./App.css";

function App() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const FetchData = async () => {
      try {
        const pullData = await fetch("http://localhost:5000/api/vehicles");
        const data = await pullData.json();
        setCars(data);
      } catch (error) {
        console.log(error);
      }
    };

    FetchData();
  }, []);
  return (
    <div>
      <Navbar />
      <main className="main-page">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Dashboard cars={cars} />} />
          <Route path="/inventory" element={<Inventory setCars={setCars} />} />
          <Route
            path="/managefleet"
            element={<ManageFleet cars={cars} setCars={setCars} />}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
export default App;
