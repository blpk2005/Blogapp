import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });
      if (!response.ok) throw new Error((await response.json()).message || 'Error creating post');
      navigate('/');
    } catch (err) {
      alert(err.message || 'Error creating post');
    }
  };

  return (
    <div className="flex justify-center items-center p-4">
      <form onSubmit={handleCreate} className="w-full max-w-lg bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Create Post</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          className="w-full p-2 border rounded mb-4 h-40"
          required
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition">
          Create
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
