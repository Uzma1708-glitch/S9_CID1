import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Main Page</Link>
      <Link to="/education">Education</Link>
      <Link to="/population">Population</Link>
      <Link to="/gender">Gender</Link>
      <Link to="/weather">Weather</Link>
      <Link to="/water">Water</Link>
      <Link to="/food">Food</Link>
    </div>
  );
}