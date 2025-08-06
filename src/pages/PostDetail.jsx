import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  const fetchComments = async () => {
    const { data } = await supabase.from('comments').select('*').eq('post_id', id).order('created_at', { ascending: true });
    setComments(data || []);
  };

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase.from('posts').select('*').eq('id', id).single();
      if (!error) {
        setPost(data);
      }
    };
    fetchPost();
    fetchComments();
  }, [id]);

  const handleDelete = async () => {
    await supabase.from('comments').delete().eq('post_id', id);
    await supabase.from('posts').delete().eq('id', id);
    navigate('/');
  };

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  const handleVote = async () => {
    const { error } = await supabase.from('posts').update({ votes: (post.votes || 0) + 1 }).eq('id', id);
    if (!error) setPost({ ...post, votes: (post.votes || 0) + 1 });
  };

  const handleComment = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('comments').insert({ post_id: id, content: newComment });
    if (!error) {
      setNewComment('');
      fetchComments(); // refresh comment list
    }
  };

  if (!post) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="mb-6 text-gray-700 whitespace-pre-line">{post.summary}</p>
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
        {post.content}
      </ReactMarkdown>

      <div className="flex gap-4 mt-6 mb-6">
        <button onClick={handleVote} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          👍 Upvote ({post.votes || 0})
        </button>
        <button onClick={handleEdit} className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
          Edit
        </button>
        <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Delete
        </button>
      </div>

      <hr className="my-6" />

      <h2 className="text-xl font-semibold mb-2">Comments</h2>
      <form onSubmit={handleComment} className="mb-4">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="w-full p-2 border rounded"
          rows="3"
          placeholder="Write a comment..."
        ></textarea>
        <button type="submit" className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
          Post Comment
        </button>
      </form>
      <ul className="space-y-2">
        {comments.map((c) => (
          <li key={c.id} className="p-3 bg-gray-100 rounded shadow-sm">
            {c.content}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostDetail;
