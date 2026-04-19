import { useEffect, useState } from 'react';
import api from '../services/api';
import { getStoredUser, setSession } from '../utils/auth';

function DashboardPage() {
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const { data } = await api.get('/auth/me');
        const storedToken = localStorage.getItem('token');
        setSession(storedToken, data.user);
        setUser(data.user);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, []);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-lg rounded-4 bg-light-subtle">
            <div className="card-body p-4 p-md-5">
              {loading ? <p className="mb-0">Loading your dashboard...</p> : null}
              {error ? <div className="alert alert-danger">{error}</div> : null}
              {!loading && !error && user ? (
                <>
                  <h2 className="fw-bold mb-2">Login Successful</h2>
                  <p className="fs-5 mb-2">
                    Welcome, <span className="text-primary fw-semibold">{user.name}</span>.
                  </p>
                  <p className="text-muted mb-0">
                    You are authenticated with JWT and your credentials have been verified.
                  </p>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
