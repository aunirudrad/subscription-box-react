import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase.config';
import { toast } from 'react-toastify';

export function Navbar() {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  const handleLogout = async () => {
    try {
      if (auth) {
        await signOut(auth);
        toast.success('Logged out successfully!');
      } else {
        toast.error('Authentication not configured');
      }
    } catch (error) {
      toast.error('Error logging out');
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar bg-base-200 shadow-lg sticky top-0 z-50">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl font-bold text-primary">
          📦 BoxHub
        </Link>
      </div>

      <div className="flex-none gap-4">
        <ul className="menu menu-horizontal px-1 hidden md:flex">
          {user && (
            <li>
              <Link 
                to="/my-profile" 
                className={isActive('/my-profile') ? 'active' : ''}
              >
                My Profile
              </Link>
            </li>
          )}
        </ul>

        {loading ? (
          <div className="loading loading-spinner loading-sm"></div>
        ) : user ? (
          <div className="dropdown dropdown-end">
            <button className="btn btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt="user avatar"
                  src={user.photoURL || 'https://via.placeholder.com/40'}
                  title={user.displayName || 'User'}
                />
              </div>
            </button>
            <ul className="dropdown-content z-50 menu p-2 shadow bg-base-100 rounded-box w-52">
              <li className="disabled">
                <a>{user.displayName || user.email}</a>
              </li>
              <li>
                <Link to="/my-profile">My Profile</Link>
              </li>
              <li>
                <button onClick={handleLogout}>Logout</button>
              </li>
            </ul>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-ghost">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
