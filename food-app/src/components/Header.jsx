import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <h1>🍔 FoodApp</h1>
      <nav>
        <Link to="/" className="nav-bar">Home</Link>
        <Link to="/about" className="nav-bar">About</Link>
        <Link to="/contactus" className="nav-bar">Contact Us</Link>
      </nav>
    </header>
  );
};

export default Header;