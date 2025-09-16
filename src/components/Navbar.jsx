import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-center space-x-6 bg-blue-600 text-white p-4 shadow">
      <Link to="/" className="hover:underline">Home</Link>
      <Link to="/greeting" className="hover:underline">Greeting</Link>
      <Link to="/about" className="hover:underline">About</Link>
    </nav>
  );
}

export default Navbar;