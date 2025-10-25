import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { token, setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => {
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-4">
      <Link to="/" className="text-xl font-bold">BlogApp</Link>
      <div className="space-x-4">
        {token ? (
          <>
            <Link to="/create">Create</Link>
            <Link to="/profile">My Posts</Link>
            <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
