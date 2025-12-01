import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/employee-form">Employee Form</Link>
    </nav>
  );
}

export default Navbar;


