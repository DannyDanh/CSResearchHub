import { useState } from 'react';
import { supabase } from '../supabase';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;

    const { data, error } = await supabase.from('posts').insert([
      { title, summary, content, votes: 0 }
    ]);

    if (error) {
      console.error('🚨 Insert error:', error.message);
      alert('Post failed to create: ' + error.message);
    } else {
      console.log('✅ Post created:', data);
      navigate('/');
    }
  };

  return (
    <form className="p-4 max-w-xl mx-auto" onSubmit={handleSubmit}>
      <input className="w-full p-2 mb-4 border" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input className="w-full p-2 mb-4 border" placeholder="Short Summary" value={summary} onChange={e => setSummary(e.target.value)} required />
      <textarea className="w-full p-2 mb-4 border" rows={8} placeholder="Content" value={content} onChange={e => setContent(e.target.value)} required></textarea>
       <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Live Preview</h3>
          <div className="border rounded p-4 bg-white text-black">
              <ReactMarkdown
              children={content}
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex]}
              />
          </div>
      </div>
      <button className="bg-blue-600 text-white mt-6 px-4 py-2 rounded">Post</button>
    </form>
  );
};

export default CreatePost;