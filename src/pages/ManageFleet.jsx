import { useState } from "react";

const ManageFleet = ({ cars, setCars }) => {
  console.log(cars);
  const [showModal, setShowModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  const handleEdit = (id) => {
    const vehicle = cars.find((car) => car.Id === id);
    if (!vehicle) return;
    setSelectedCar({
      ...vehicle,
      MileageOut:
        vehicle.Status === "In Use"
          ? (vehicle.MileageOut ?? vehicle.Mileage)
          : vehicle.Mileage,
      MileageIn: vehicle.Status === "In Use" ? vehicle.MileageIn : null,
    });
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedCar(null);
  };

  const handleRemove = async (id) => {
    const confirmed = confirm("Are you sure you want to delete this vehicle?");

    if (!confirmed) return;

    try {
      const response = await fetch(`http://localhost:5000/api/vehicles/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }
      setCars((prevCars) => {
        return prevCars.filter((car) => car.Id !== id);
      });

      alert(data.message);
    } catch (error) {
      console.error("Error deleting vehicle: ", error);
      alert("Unable to confirm deletion. Please check the inventory.");
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setSelectedCar((prevCar) => {
      return { ...prevCar, [name]: value };
    });
  };

  const handleUpdateRecord = async () => {
    console.log(selectedCar);
    const vehicle = {
      ...selectedCar,
      Year: Number(selectedCar.Year),
      MileageOut:
        selectedCar.MileageOut == null || selectedCar.MileageOut === ""
          ? null
          : Number(selectedCar.MileageOut),
      MileageIn:
        selectedCar.MileageIn == null || selectedCar.MileageIn === ""
          ? null
          : Number(selectedCar.MileageIn),
    };

    try {
      const response = await fetch(
        `http://localhost:5000/api/vehicles/${selectedCar.Id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(vehicle),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }
      setCars((prevCars) => {
        return prevCars.map((car) => {
          return car.Id === selectedCar.Id ? data.vehicle : car;
        });
      });
      alert(data.message);
      handleClose();
    } catch (error) {
      console.error("Error updating vehicle:", error);
      alert("Unable to confirm vehicle update.");
    }
  };

  return (
    <div className="card">
      {showModal && selectedCar && (
        <>
          <div
            className="modal fade show d-block"
            role="dialog"
            aria-modal="true"
            aria-labelledby="updateModalTitle"
            tabIndex={-1}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="updateModalTitle">
                    Update Vehicle
                  </h5>

                  <button
                    type="button"
                    className="close"
                    onClick={handleClose}
                    aria-label="Close"
                  >
                    <span aria-hidden="true">&times;</span>
                  </button>
                </div>

                <div className="modal-body">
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
                      value={selectedCar.VIN}
                      onChange={handleChange}
                      maxLength={17}
                    />
                  </div>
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
                      value={selectedCar.Plate}
                      onChange={handleChange}
                      maxLength={15}
                    />
                  </div>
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
                        value={selectedCar.Make}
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
                        value={selectedCar.Model}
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
                        value={selectedCar.Year}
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
                        value={selectedCar.Color}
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
                        value={selectedCar.Type}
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
                        value={selectedCar.FuelType}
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
                  <div className="form-group">
                    <label htmlFor="status">Status</label>

                    <select
                      className="form-control"
                      id="status"
                      name="Status"
                      value={selectedCar.Status}
                      onChange={handleChange}
                    >
                      <option value="Available">Available</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="In Use">In Use</option>
                    </select>
                  </div>
                  <div className="form-row">
                    {/* Year */}
                    <div className="form-group col-md-6">
                      <label htmlFor="mileageout">Mileage Out</label>

                      <input
                        type="text"
                        id="mileageout"
                        className="form-control"
                        name="MileageOut"
                        placeholder="Enter MileageOut..."
                        value={selectedCar.MileageOut ?? ""}
                        onChange={handleChange}
                        min={0}
                      />
                    </div>

                    {/* Color */}
                    <div className="form-group col-md-6">
                      <label htmlFor="mileagein">Mileage In</label>

                      <input
                        type="text"
                        id="mileagein"
                        name="MileageIn"
                        className="form-control"
                        placeholder="Mileage Out..."
                        value={selectedCar.MileageIn ?? ""}
                        onChange={handleChange}
                        min={selectedCar.MileageIn ?? 0}
                      />
                    </div>
                  </div>
                  {selectedCar.MileageDriven >= 5000 ? (
                    <h4 className="text-danger">Oil Change due</h4>
                  ) : selectedCar.MileageDriven >= 4500 &&
                    selectedCar.MileageDriven < 5000 ? (
                    <h4 className="text-warning">Oil Change due soon</h4>
                  ) : (
                    ""
                  )}
                  <div className="form-group">
                    <label htmlFor="maintenancenote">Maintenance Note</label>
                    <textarea
                      className="form-control"
                      name="MaintenanceNote"
                      cols={4}
                      rows={4}
                      value={selectedCar.MaintenanceNote}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleClose}
                  >
                    Close
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleUpdateRecord}
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show"></div>
        </>
      )}

      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">Vehicle</th>
            <th scope="col">Plate</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => {
            return (
              <tr key={car.Id}>
                <td>
                  {car.Make} {car.Model}
                </td>
                <td>{car.Plate}</td>
                <td>
                  <span
                    className={
                      car.Status === "Available"
                        ? "available-status"
                        : car.Status === "In Use"
                          ? "in_use-status"
                          : "maintenance-status"
                    }
                  >
                    {car.Status}
                  </span>
                </td>
                <td>
                  <i
                    className="fa-solid fa-pen-to-square text-primary"
                    onClick={() => handleEdit(car.Id)}
                  ></i>
                  <i
                    data-toggle="modal"
                    data-target="#updateModal"
                    className="fa-solid fa-trash-can ml-2 text-danger"
                    onClick={() => handleRemove(car.Id)}
                  ></i>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
export default ManageFleet;
