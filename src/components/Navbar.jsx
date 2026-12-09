import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link to="/home" className="navbar-brand">
          FleetGenie
        </Link>
        <button
          type="button"
          className="navbar-toggler"
          data-toggle="collapse"
          data-target="#navbarFleetGenie"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarFleetGenie">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link to="/home" className="nav-link text-light">
                <i class="fa-solid fa-house-user"></i> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/inventory" className="nav-link text-light">
                <i class="fa-solid fa-warehouse"></i> Inventory
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/managefleet" className="nav-link text-light">
                <i class="fa-solid fa-right-to-bracket"></i> Manage Fleet
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
