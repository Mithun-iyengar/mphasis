import { Link, useLocation, useNavigate } from 'react-router-dom';
import { clearSession, getStoredUser, getToken } from '../utils/auth';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = getStoredUser();
  const token = getToken();

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-semibold" to="/">
          Demo Login
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === '/signup' ? 'active' : ''}`} to="/signup">
                Signup
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`} to="/login">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === '/users' ? 'active' : ''}`} to="/users">
                Registered Users
              </Link>
            </li>
            {token && user ? (
              <>
                <li className="nav-item">
                  <Link
                    className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                    to="/dashboard"
                  >
                    Hi, {user.name}
                  </Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light btn-sm ms-lg-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : null}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
