import { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialState = {
  Vin: "",
  Plate: "",
  Make: "",
  Model: "",
  Year: "",
  Color: "",
  Type: "",
  Mileage: 0,
  FuelType: "",
  Status: "Available",
};

const Inventory = ({ setCars }) => {
  const [newCar, setNewCar] = useState(initialState);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setNewCar((prevCar) => {
      return {
        ...prevCar,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      String(newCar.Vin).trim() === "" ||
      String(newCar.Plate).trim() === "" ||
      String(newCar.Make).trim() === "" ||
      String(newCar.Model).trim() === "" ||
      String(newCar.Year).trim() === "" ||
      String(newCar.Color).trim() === "" ||
      String(newCar.Type).trim() === "" ||
      String(newCar.Mileage).trim() === "" ||
      String(newCar.FuelType).trim() === "" ||
      String(newCar.Status).trim() === ""
    ) {
      alert("Please complete all fields.");
      return;
    }
    const vehicle = {
      ...newCar,
      Year: Number(newCar.Year),
      Mileage: Number(newCar.Mileage),
    };
    try {
      const response = await fetch("http://localhost:5000/api/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(vehicle),
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }
      console.log(data.vehicle);
      // Update the parent state
      setCars((prevCars) => [...prevCars, data.vehicle]);
      alert(data.message);
      setNewCar({ ...initialState });
      navigate("/");
    } catch (error) {
      console.error("⛔Error registering vehicles", error);
    }
  };

  const handleCancel = () => {
    if (confirm("Are You Sure?")) {
      setNewCar({ ...initialState });
      navigate("/");
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header fleet-add">
        <h4>
          <i className="fa-solid fa-car"></i> Register New Vehicle
        </h4>
      </div>

      <div className="card-body">
        <p className="lead">Add a new vehicle to your fleet inventory.</p>

        <form id="vehicleForm" onSubmit={handleSubmit}>
          <h4>Vehicle Identification</h4>

          {/* VIN */}
          <div className="form-group">
            <label htmlFor="vin" className="text-secondary">
              Vehicle Identification Number (VIN)
            </label>

            <input
              type="text"
              id="vin"
              name="Vin"
              placeholder="Enter VIN..."
              className="form-control"
              value={newCar.Vin}
              onChange={handleChange}
              maxLength={17}
            />
          </div>

          {/* License Plate */}
          <div className="form-group">
            <label htmlFor="license_plate" className="text-secondary">
              License Plate
            </label>

            <input
              type="text"
              id="license_plate"
              name="Plate"
              className="form-control"
              placeholder="e.g. KJH-482"
              value={newCar.Plate}
              onChange={handleChange}
              maxLength={15}
            />
          </div>

          <hr />

          <h4>Vehicle Specifications</h4>

          <div className="form-row">
            {/* Make */}
            <div className="form-group col-md-6">
              <label htmlFor="make">Make</label>

              <input
                type="text"
                placeholder="Enter Make..."
                id="make"
                name="Make"
                className="form-control"
                value={newCar.Make}
                onChange={handleChange}
                maxLength={50}
              />
            </div>

            {/* Model */}
            <div className="form-group col-md-6">
              <label htmlFor="model">Model</label>

              <input
                type="text"
                placeholder="Enter Model..."
                id="model"
                name="Model"
                className="form-control"
                value={newCar.Model}
                onChange={handleChange}
                maxLength={50}
              />
            </div>
          </div>

          <div className="form-row">
            {/* Year */}
            <div className="form-group col-md-6">
              <label htmlFor="year">Year</label>

              <input
                type="number"
                id="year"
                className="form-control"
                name="Year"
                placeholder="Enter Year..."
                value={newCar.Year}
                onChange={handleChange}
                min={1981}
                max={new Date().getFullYear() + 1}
              />
            </div>

            {/* Color */}
            <div className="form-group col-md-6">
              <label htmlFor="color">Color</label>

              <input
                type="text"
                id="color"
                name="Color"
                className="form-control"
                placeholder="Enter Color..."
                value={newCar.Color}
                onChange={handleChange}
                maxLength={30}
              />
            </div>
          </div>

          <div className="form-row">
            {/* Vehicle Type */}
            <div className="form-group col-md-6">
              <label htmlFor="vehicleType">Vehicle Type</label>

              <select
                className="form-control"
                id="vehicleType"
                name="Type"
                value={newCar.Type}
                onChange={handleChange}
              >
                <option value="">Select Vehicle Type</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Crossover">Crossover</option>
                <option value="Truck">Pickup Truck</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Coupe">Coupe</option>
                <option value="Minivan">Minivan</option>
                <option value="Van">Van</option>
              </select>
            </div>

            {/* Fuel Type */}
            <div className="form-group col-md-6">
              <label htmlFor="fuelType">Fuel Type</label>

              <select
                className="form-control"
                id="fuelType"
                name="FuelType"
                value={newCar.FuelType}
                onChange={handleChange}
              >
                <option value="">Select Fuel Type</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
                <option value="Gasoline">Gasoline</option>
              </select>
            </div>
          </div>

          <hr />

          <h4>Fleet Information</h4>

          <div className="form-row">
            {/* Mileage */}
            <div className="form-group col-md-6">
              <label htmlFor="mileage">Mileage</label>

              <input
                type="number"
                name="Mileage"
                value={newCar.Mileage}
                onChange={handleChange}
                className="form-control"
                id="mileage"
                min={0}
                step={1}
              />
            </div>

            {/* Status */}
            <div className="form-group col-md-6">
              <label htmlFor="status">Status</label>

              <select
                className="form-control"
                id="status"
                name="Status"
                value={newCar.Status}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Maintenance">Maintenance</option>
                <option value="In Use">In Use</option>
              </select>
            </div>
          </div>
        </form>
      </div>

      <div className="card-footer">
        <button type="button" className="btn btn-danger" onClick={handleCancel}>
          Cancel
        </button>

        <button
          type="submit"
          form="vehicleForm"
          className="btn btn-primary ml-2"
        >
          <i className="fa-solid fa-floppy-disk"></i> Register Vehicle
        </button>
      </div>
    </div>
  );
};

export default Inventory;
