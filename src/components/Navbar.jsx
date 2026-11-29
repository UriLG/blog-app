import { Link, useNavigate } from "react-router";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav>
      <ul className="nav-links">
        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="/posts">
            Blog Posts
          </Link>
        </li>

        <li>
          <Link to="/contact">
            Contact
          </Link>
        </li>

        {isAuthenticated ? (
          <>
            <li className="nav-user">Hi, {user.name.split(" ")[0]}</li>
            <li>
              <button className="theme-toggle" onClick={handleLogout}>
                Log out
              </button>
            </li>
          </>
        ) : (
          <li><Link to="/login">Log in</Link></li>
        )}

        <li>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;