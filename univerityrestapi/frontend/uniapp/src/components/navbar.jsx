import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={navStyles}>
      <div style={logoStyles}>University System</div>
      <ul style={linkListStyles}>
        <li>
          <Link to="/" style={linkStyles}>Home</Link>
        </li>
        <li>
          <Link to="/degrees" style={linkStyles}>Degrees</Link>
        </li>
        <li>
            <Link to="/cohorts" style={linkStyles}>Cohorts</Link>
        </li>
        <li>
            <Link to="/modules" style={linkStyles}>Modules</Link>
        </li>
        <li>
          <Link to="/students/create" style={linkStyles}>Add Student</Link>
        </li>
      </ul>
    </nav>
  );
}

// Basic styling
const navStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem',
  backgroundColor: '#333',
  color: 'white'
};

const logoStyles = {
  fontSize: '1.5rem',
  fontWeight: 'bold'
};

const linkListStyles = {
  display: 'flex',
  gap: '1rem',
  listStyle: 'none'
};

const linkStyles = {
  color: 'white',
  textDecoration: 'none'
};

export default Navbar;
