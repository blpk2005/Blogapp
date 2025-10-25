import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api/auth';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null); // State for feedback messages
  const [loading, setLoading] = useState(false); // State for loading status
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading
    setMessage(null); // Clear previous messages

    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password }),
      });

      // If the network request failed entirely (the 'Failed to fetch' case) 
      // the error is caught in the catch block below.

      if (!response.ok) {
        // This handles server-side errors (400, 500, etc.)
        const errorData = await response.json();
        throw new Error(errorData.message || 'Registration failed due to server error.');
      }

      setMessage('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500); // Redirect after message displays
      
    } catch (err) {
      // 🛑 The "Failed to fetch" error lands here 🛑
      const errorMessage = err.message.includes('fetch') 
        ? `Connection Error: Is the backend server running on port 5000? Details: ${err.message}`
        : err.message;
        
      setMessage(errorMessage);
      console.error('Registration Error:', err);
      
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        
        {/* Feedback Message Area */}
        {message && (
          <p className={`p-3 mb-4 rounded text-sm ${message.includes('successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </p>
        )}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="w-full p-2 border rounded mb-4 focus:ring-blue-500 focus:border-blue-500"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full p-2 border rounded mb-4 focus:ring-blue-500 focus:border-blue-500"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full p-2 border rounded mb-4 focus:ring-blue-500 focus:border-blue-500"
          required
        />
        <button 
          type="submit" 
          className={`w-full text-white p-2 rounded transition ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600'}`}
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Register'}
        </button>
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
