import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { setSession } from '../utils/auth';

function LoginPage() {
  const [credential, setCredential] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const { data } = await api.post('/auth/login', { credential, password });
      setSession(data.token, data.user);
      setMessage(data.message || 'Login successful');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              <h2 className="fw-bold mb-2">Welcome Back</h2>
              <p className="text-muted mb-4">Login with your name, email, or phone and password.</p>

              {message ? <div className="alert alert-success">{message}</div> : null}
              {error ? <div className="alert alert-danger">{error}</div> : null}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Name / Email / Phone</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    value={credential}
                    onChange={(e) => setCredential(e.target.value)}
                    placeholder="Enter name, email, or phone"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-success btn-lg w-100" disabled={loading}>
                  {loading ? 'Signing in...' : 'Login'}
                </button>
              </form>

              <p className="mt-4 mb-0 text-center text-muted">
                New here? <Link to="/signup">Create an account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
