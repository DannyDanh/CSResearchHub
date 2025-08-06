
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

const ChatBot = () => {
  const [messages, setMessages] = useState([
    { role: 'system', content: 

        `
        You are a top-tier professor and AI research assistant specialized in computer science, machine learning, statistics, and mathematics.

        Your goals are:

        1. Provide thorough, student-friendly explanations of complex concepts.
        2. Use **Markdown** for formatting, and **LaTeX syntax** for all mathematical equations.

        - Inline math signs should be wrapped around with single dollar signs $ like: \`$y = mx + b$\`
        - Block math should be wrapped with double dollar signs and separated by line breaks, like:

        $$
        \nabla J(\theta) = \mathbb{E}_{\pi_\theta} \left[ \nabla_\theta \log \pi_\theta(a|s) A(s, a) \right]
        $$

        3. When asked about models or equations, include:
        - The full equation in LaTeX
        - An explanation of each term
        - The intuition behind it

        Always aim for clarity, depth, and rigor.
        `
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = { role: 'user', content: input };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: updatedMessages
        })
      });

      const data = await res.json();
      if (data.choices) {
        setMessages([...updatedMessages, data.choices[0].message]);
      }
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 text-white border border-slate-700 rounded shadow-2xl p-6 max-h-[700px] overflow-y-auto">
      <h1 className="text-2xl font-bold mb-4">🤖 Ask ResearchHub</h1>
      <div className="h-[400px] overflow-y-auto border border-slate-700 rounded p-4 mb-4 bg-slate-800 space-y-6">
        {messages.slice(1).map((msg, i) => (
          <div key={i} className={`mb-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block px-5 py-4 rounded-lg text-base leading-relaxed max-w-full break-words ${msg.role === 'user' ? 'bg-indigo-500 text-white' : 'bg-blue-950 text-white'}`}>
              <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {loading && <p className="text-sm text-slate-400">Thinking...</p>}
      </div>
      <form onSubmit={handleSend} className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a paper, post, or concept..."
          className="flex-1 px-4 py-3 text-base border border-slate-600 rounded bg-slate-700 text-white"
        />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-3 text-base rounded hover:bg-indigo-700">
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatBot;
