import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, useParams } from 'react-router-dom';
import { House, Grid3x3Gap, Cart, Person, Gear, List } from 'react-bootstrap-icons';

// LandingLayout.jsx using Bootstrap instead of Tailwind
// Install: npm install react-bootstrap bootstrap react-bootstrap-icons
import 'bootstrap/dist/css/bootstrap.min.css';
const tabs = [
  { to: '/', label: 'Home', icon: <House /> },
  { to: '/products', label: 'Products', icon: <Grid3x3Gap /> },
  { to: `/reports`, label: 'Cart', icon: <Cart /> },
  { to: '/profile', label: 'Profile', icon: <Person /> },
  { to: '/settings', label: 'Settings', icon: <Gear /> },
];

export default function MainLayout() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <div className={`bg-white border-end ${open ? 'p-3' : 'p-2'} d-flex flex-column`} style={{ width: open ? '220px' : '60px', transition: 'width 0.3s' }}>
        <div className="d-flex align-items-center mb-3 border-bottom pb-2">
          <button className="btn btn-light p-1 me-2" onClick={() => setOpen(!open)}>
            <List />
          </button>
          {open && <h5 className="mb-0">MyApp</h5>}
        </div>

        <ul className="nav flex-column mb-auto">
          {tabs.map((t) => (
            <li className="nav-item mb-1" key={t.to}>
              <NavLink
                to={t.to}
                className={({ isActive }) =>
                  `nav-link d-flex align-items-center gap-2 ${isActive ? 'active bg-primary text-white rounded' : 'text-dark'}`
                }
              >
                {t.icon}
                {open && <span>{t.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mt-auto border-top pt-3">
          <button onClick={() => navigate('/auth/login')} className="btn btn-outline-secondary w-100">
            <Person className="me-2" /> {open && 'Sign In'}
          </button>
        </div>
      </div>

      {/* Main area */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Top Bar */}
        <nav className="navbar navbar-expand bg-white border-bottom px-3 shadow-sm">
          <div className="container-fluid justify-content-between">
            <div>
              <h5 className="mb-0">Welcome to MyApp</h5>
            </div>

            <div className="d-flex align-items-center gap-3">
              <input type="search" className="form-control form-control-sm" placeholder="Search..." style={{ width: '200px' }} />
              <button className="btn btn-light">🔔</button>
              <img
                src="https://i.pravatar.cc/40?u=landing"
                alt="avatar"
                className="rounded-circle border"
                width="35"
                height="35"
              />
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4">
          <div className="bg-white border rounded-3 shadow-sm p-4">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-top text-center text-muted small py-2 bg-white">
          © {new Date().getFullYear()} MyApp — Built with Bootstrap
        </footer>
      </div>
    </div>
  );
}