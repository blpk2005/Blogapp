import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    fetch('http://localhost:5000/api/users/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.log(err));

    fetch('http://localhost:5000/api/posts/my-posts', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err));
  }, []);

  if (!user) return <p>Loading profile...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Profile: {user.username}</h1>
      <p className="mb-4">Email: {user.email}</p>
      <h2 className="text-2xl font-semibold mb-2">My Posts</h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      <ul className="space-y-2">
        {posts.map(post => (
          <li key={post._id} className="border p-2 rounded hover:shadow-md transition">
            <Link to={`/posts/${post._id}`} className="text-blue-500">{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Profile;
