import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';
import Navbar from './components/Navbar';
import Form from './pages/Form';
import ChatBot from './pages/ChatBot';

const App = () => {
  const [showChat, setShowChat] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  return (
    <Router>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 z-50 bg-yellow-500 hover:bg-yellow-400 text-white p-4 rounded-full shadow-lg text-xl"
        title="Chat with AI"
      >
        💬
      </button>
      {showChat && (
        <div className="fixed bottom-25 right-6 w-full max-w-3xl z-100">
          <ChatBot />
        </div>
      )}
      <Routes>
        <Route path="/" element={<Home searchQuery={searchQuery}/>} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/edit/:id" element={<Form />} />
        <Route path="/chat" element={<ChatBot />} />
      </Routes>
    </Router>
  );
};

export default App;