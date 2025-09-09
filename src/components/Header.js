import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        backgroundColor: '#FF6F61',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white',
        boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
        zIndex: 1000,
      }}
    >
      <h2 style={{ margin: 0 }}>Taylor's Recipes</h2>

      <nav>
        <Link
          to="/"
          style={{
            marginRight: '20px',
            color: location.pathname === '/' ? '#FFD700' : 'white',
            textDecoration: 'none',
            fontWeight: location.pathname === '/' ? 'bold' : 'normal',
          }}
        >
          Search
        </Link>
        <Link
          to="/favourites"
          style={{
            color: location.pathname === '/favourites' ? '#FFD700' : 'white',
            textDecoration: 'none',
            fontWeight: location.pathname === '/favourites' ? 'bold' : 'normal',
          }}
        >
          Favourites
        </Link>
      </nav>
    </header>
  );
}

export default Header;
