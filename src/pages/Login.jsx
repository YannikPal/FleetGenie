import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [login, setLogin] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (login.username === "admin" && login.password === "1234") {
      setError(false);
      navigate("/home", { replace: true });
    } else {
      setError(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLogin((prevLogin) => {
      return { ...prevLogin, [name]: value };
    });
  };
  return (
    <div className="login">
      <div className="card login-container">
        <form className="form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              className="form-control"
              type="text"
              placeholder="Username"
              name="username"
              value={login.username}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="username">Password</label>
            <input
              type="password"
              placeholder="Password..."
              className="form-control"
              name="password"
              value={login.password}
              onChange={handleChange}
            />
          </div>

          {error && (
            <p className="text-danger">
              Invalid password or username. Please retry
            </p>
          )}
          <button type="submit" className="btn btn-danger btn-block">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};
export default Login;
