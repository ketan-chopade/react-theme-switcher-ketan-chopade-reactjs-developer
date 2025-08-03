import React, { useContext } from 'react';
import { ThemeContext } from '../context/themeContext';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      padding: '1rem',
      background: '#ddd',
      zIndex: 1000,
    }}>
      <div>
        <strong>Multi-Theme App</strong> |
        <Link to="/" style={{ margin: '0 1rem' }}>Home</Link>
        <Link to="/about" style={{ margin: '0 1rem' }}>About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <select value={theme} onChange={(e) => setTheme(e.target.value as any)}>
        <option value="theme1">Theme 1</option>
        <option value="theme2">Theme 2</option>
        <option value="theme3">Theme 3</option>
      </select>
    </header>
  );
};

export default Header;
