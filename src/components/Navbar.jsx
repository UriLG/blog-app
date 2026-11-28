import { Link } from "react-router";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav>
      <ul className="nav-links">
        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="/contact">
            Contact
          </Link>
        </li>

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