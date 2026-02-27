import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { updateProfile } from 'firebase/auth';
import { auth } from '../firebase.config';
import { toast } from 'react-toastify';

export function MyProfile() {
  const { user } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'BoxHub - My Profile';
    if (user) {
      setName(user.displayName || '');
      setPhotoURL(user.photoURL || '');
    }
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL
      });
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Loading...</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-base-100 py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Info Card */}
          <div className="md:col-span-1">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <img
                  src={photoURL || 'https://via.placeholder.com/100'}
                  alt="Profile"
                  className="w-24 h-24 rounded-full border-4 border-primary"
                />
                <h2 className="card-title mt-4">{name}</h2>
                <p className="opacity-75">{user.email}</p>
                <div className="divider"></div>
                <p className="text-sm">
                  Member since{' '}
                  <span className="font-bold">
                    {new Date(user.metadata.creationTime).toLocaleDateString()}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Edit Profile Form */}
          <div className="md:col-span-2">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title mb-6">Edit Profile</h2>

                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Full Name</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="input input-bordered"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={loading}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input
                      type="email"
                      placeholder="Your email"
                      className="input input-bordered bg-base-200"
                      value={user.email}
                      disabled
                    />
                    <label className="label">
                      <span className="label-text-alt">
                        Email cannot be changed
                      </span>
                    </label>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Photo URL</span>
                    </label>
                    <input
                      type="url"
                      placeholder="Enter photo URL"
                      className="input input-bordered"
                      value={photoURL}
                      onChange={(e) => setPhotoURL(e.target.value)}
                      disabled={loading}
                    />
                    <label className="label">
                      <span className="label-text-alt">
                        Use a valid image URL (e.g., from imgbb.com)
                      </span>
                    </label>
                  </div>

                  {photoURL && (
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Photo Preview</span>
                      </label>
                      <img
                        src={photoURL}
                        alt="Preview"
                        className="w-24 h-24 rounded-lg border border-base-300"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary w-full"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="loading loading-spinner"></span>
                    ) : (
                      'Save Changes'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Activity */}
        <div className="mt-8">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title mb-6">Your Subscription Activity</h2>
              <div className="stats stats-vertical md:stats-horizontal w-full">
                <div className="stat">
                  <div className="stat-title">Active Subscriptions</div>
                  <div className="stat-value">3</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Total Spent</div>
                  <div className="stat-value">$299.97</div>
                </div>
                <div className="stat">
                  <div className="stat-title">Member Since</div>
                  <div className="stat-value text-2xl">
                    {new Date(user.metadata.creationTime).getFullYear()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
