import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

const Form = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState({ title: '', content: '' });

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase.from('posts').select('title, summary, content').eq('id', id).single();
      if (!error) {
        setPost(data);
      }
    };
    fetchPost();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('posts').update(post).eq('id', id);
    if (error) {
      alert('Failed to update post');
    } else {
      alert('Post updated successfully');
      navigate(`/post/${id}`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Post</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          type="text"
          value={post.title}
          onChange={(e) => setPost({ ...post, title: e.target.value })}
          className="w-full px-4 py-2 border rounded"
          disabled={!id}
        />
        <textarea
          value={post.summary}
          onChange={(e) => setPost({ ...post, summary: e.target.value })}
          className="w-full px-4 py-2 border rounded"
          rows="3"
        ></textarea>
        <textarea
          value={post.content}
          onChange={(e) => setPost({ ...post, content: e.target.value })}
          className="w-full px-4 py-2 border rounded"
          rows="6"
        ></textarea>
        <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Live Preview</h3>
            <div className="border rounded p-4 bg-white text-black">
                <ReactMarkdown
                children={post.content}
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
                />
            </div>
        </div>
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
          Save Changes
        </button>
        </form>
      
    </div>
  );
};

export default Form;
