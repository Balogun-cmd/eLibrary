import { Link, useLocation } from "react-router-dom";
import Logo3 from "../assets/Logo3.jpg";

export function Sidebar() {
  const location = useLocation();

  return (
    <div
      className="d-flex flex-column bg-white vh-130 p-3 shadow"
      style={{ width: "240px" }}
    >
      {/* LOGO */}
      <div className="text-center mb-4">
        <img src={Logo3} alt="Logo" style={{ width: "120px" }} />
      </div>

      {/* MENU */}
      <ul className="nav flex-column">

        <li className="nav-item mb-3">
          <Link
            to="/dashboard"
            className={`nav-link ${
              location.pathname === "/dashboard"
                ? "bg-dark text-white rounded"
                : "text-dark"
            }`}
          >
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link
            to="/profile"
            className={`nav-link ${
              location.pathname === "/profile"
                ? "bg-dark text-white rounded"
                : "text-dark"
            }`}
          >
            Profile
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link
            to="/book"
            className={`nav-link ${
              location.pathname === "/book"
                ? "bg-dark text-white rounded"
                : "text-dark"
            }`}
          >
            Books
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link
            to="/favorites"
            className={`nav-link ${
              location.pathname === "/favorites"
                ? "bg-dark text-white rounded"
                : "text-dark"
            }`}
          >
            Favorites
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link
            to="/settings"
            className={`nav-link ${
              location.pathname === "/settings"
                ? "bg-dark text-white rounded"
                : "text-dark"
            }`}
          >
            Settings
          </Link>
        </li>

        <li className="nav-item mt-4">
          <Link
            to="/"
            className="nav-link text-danger"
          >
            Logout
          </Link>
        </li>

      </ul>
    </div>
  );
}