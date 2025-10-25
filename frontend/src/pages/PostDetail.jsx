import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data))
      .catch(err => console.log(err));
  }, [id]);

  const handleDelete = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/posts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error((await response.json()).message || 'Error deleting post');
      navigate('/');
    } catch (err) {
      alert(err.message || 'Error deleting post');
    }
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="mb-4">{post.content}</p>
      <div className="flex gap-4">
        <Link to={`/posts/edit/${id}`} className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 transition">
          Edit
        </Link>
        <button onClick={handleDelete} className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition">
          Delete
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
