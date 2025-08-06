import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Navbar = ({searchQuery, setSearchQuery}) => {
  // const navigate = useNavigate();
  // const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Search not implemented. You searched for: ${searchQuery}`);
    }
  };

  return (
    <header className="bg-indigo-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-center gap-10 text-center">
          <Link to="/" className="text-3xl font-extrabold tracking-tight text-white hover:text-indigo-300 transition">
            📚 ResearchHub
          </Link>
          <nav className="flex gap-4 text-lg">
            {/* <Link to="/" className="hover:text-indigo-300 font-medium transition">Home</Link> */}
            <Link
              to="/create"
              className="bg-yellow-500 text-indigo-900 font-bold px-4 py-2 rounded shadow-md hover:bg-yellow-300 transition duration-300"
            >
              ✍️ Write a Blog!
            </Link>
            {/* <Link to="/form" className="hover:text-indigo-300 font-medium transition">Update Blog</Link> */}
          </nav>
        </div>
        <form onSubmit={handleSearch} className="w-full max-w-md flex items-center gap-2">
          <input
            type="text"
            placeholder="Search papers or posts..."
            className="w-full px-4 py-2 rounded-md text-white-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            type="submit"
            className="bg-white text-indigo-800 px-4 py-2 rounded-md hover:bg-indigo-200 font-semibold transition"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
};

export default Navbar;