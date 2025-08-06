import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase';

const BlogList = ({ searchQuery, sortBy = 'votes' }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('posts')
        .select('id, title, summary, votes, created_at')
        .order(sortBy, { ascending: false });

      if (!error) setPosts(data);
    };

    fetchPosts();
  }, [sortBy]);

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="rounded-xl bg-gray-50">
      {filteredPosts.map((post) => (
        <Link
          to={`/post/${post.id}`}
          key={post.id}
          className="block border rounded p-4 mb-4 hover:shadow transition bg-white"
        >
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
              ▲ {post.votes || 0}
            </span>
          </div>
          <p className="text-gray-700 mb-1">{post.summary}</p>
          <p className="text-gray-400 text-sm">
            {new Date(post.created_at).toLocaleString()}
          </p>
        </Link>
      ))}
    </div>
  );
};

export default BlogList;