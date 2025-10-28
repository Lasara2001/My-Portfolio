import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-950 via-purple-800 to-pink-600 px-8 py-6 shadow-lg flex items-center justify-between">
      <div className="text-3xl font-bold">Sanduni Lasara</div>
      <div className="flex space-x-15 ml-auto text-xl">
        <Link to="/" className="hover:text-gray-200 transition-colors">Home</Link>
        <Link to="/about" className="hover:text-gray-200 transition-colors">About Me</Link>
        <Link to="/projects" className="hover:text-gray-200 transition-colors">Projects</Link>
        <Link to="/contact" className="hover:text-gray-200 transition-colors">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;