// --- FILE: src/pages/Home.jsx ---
import { useState } from 'react';
import BlogList from '../components/BlogList';
import ArxivFeed from '../components/ArxivFeed';

const Home = ({searchQuery}) => {
  // const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('votes');

  return (
    <div className="m-4 px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div className="space-x-3">
          <button
            onClick={() => setSortBy('votes')}
            className={`px-3 py-1 rounded ${sortBy === 'votes' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
          >
            Sort by Upvotes
          </button>
          <button
            onClick={() => setSortBy('created_at')}
            className={`px-3 py-1 rounded ${sortBy === 'created_at' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
          >
            Sort by Date
          </button>
        </div>
      </div>


      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:basis-3/5">
          <h2 className="text-2xl font-semibold mb-4">🔥 Blog Posts</h2>
          <BlogList searchQuery={searchQuery} sortBy={sortBy} />
        </div>

        <div className="md:basis-2/5">
          <h2 className="text-2xl font-semibold mb-4">📄 Latest Papers</h2>
          <ArxivFeed searchQuery={searchQuery} />
        </div>
      </div>

    </div>
  );
};

export default Home;
