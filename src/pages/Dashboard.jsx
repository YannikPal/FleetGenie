const Dashboard = ({ cars }) => {
  return (
    <>
      <div className="card">
        <div className="card-header">
          <h4>
            <i className="fa-solid fa-car-side"></i> FleetGenie
          </h4>
        </div>
        <div className="card-body">
          <p className="lead">Fleet overview</p>
          <div className="fleet-overview">
            <div className="card-vehicle total-vehicles total-cars">
              <div>
                <p>Total Vehicles</p>
                <p>
                  <i className="fa-solid fa-car-side"></i>
                </p>
              </div>
              <div>
                <h4 className="total-cars-text">{cars.length}</h4>
              </div>
            </div>

            <div className="card-vehicle available available-cars">
              <div>
                <p className="available-title">Available</p>
                <p>
                  <i className="fa-regular fa-circle-check"></i>
                </p>
              </div>
              <div>
                <h4 className="available-cars-text">
                  {
                    cars.filter((car) => {
                      return car.Status === "Available";
                    }).length
                  }
                </h4>
              </div>
            </div>

            <div className="card-vehicle  in_use-cars in_use-cars_border">
              <div>
                <p className="in-use-title">In Use</p>
                <p>
                  <i className="fa-solid fa-key"></i>
                </p>
              </div>
              <div>
                <h4 className="in_use-cars-text">
                  {
                    cars.filter((car) => {
                      return car.Status === "In Use";
                    }).length
                  }
                </h4>
              </div>
            </div>

            <div className="card-vehicle maintenance-cars">
              <div>
                <p className="available-title maintenance-title">Maintenance</p>
                <p>
                  <i className="fa-solid fa-wrench"></i>
                </p>
              </div>
              <div>
                <h4 className="maintenance-title-text">
                  {
                    cars.filter((car) => {
                      return car.Status === "Maintenance";
                    }).length
                  }
                </h4>
              </div>
            </div>
          </div>
          <p className="fleet-inventory lead">Fleet Inventory</p>
          <table className="table table-striped">
            <thead>
              <tr>
                <th scope="col">Vehicle</th>
                <th scope="col">Plate</th>
                <th scope="col" className="status-column">
                  Status
                </th>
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
                    <td className="status-column">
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
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
export default Dashboard;
