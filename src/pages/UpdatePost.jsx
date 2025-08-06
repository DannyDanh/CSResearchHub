import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

const UpdatePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      const { data } = await supabase.from('posts').select('*').eq('id', id).single();
      if (data) {
        setTitle(data.title);
        setSummary(data.summary);
        setContent(data.content);
      }
    };
    fetchPost();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await supabase.from('posts').update({ title, summary, content }).eq('id', id);
    navigate(`/post/${id}`);
  };

  return (
    <form onSubmit={handleUpdate} className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Update Post</h1>
      <input className="w-full p-2 mb-4 border" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input className="w-full p-2 mb-4 border" placeholder="Summary" value={summary} onChange={e => setSummary(e.target.value)} required />
      <textarea className="w-full p-2 mb-4 border" rows={8} placeholder="Content" value={content} onChange={e => setContent(e.target.value)} required></textarea>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Update</button>
    </form>
  );
};

export default UpdatePost;