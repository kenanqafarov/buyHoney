// Header.js
import React from 'react';
import '../styles/ComponentStyles/header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="top-nav">
        <div>Dəstək: (012) 123-45-67</div>
        <div>Mesajlar | Giriş</div>
      </div>
      <nav className="main-nav">
        <h1 className="logo">BeeHoney</h1>
        <ul className="nav-menu">
          <li>Bütün bal növləri</li>
          <li>Haqqımızda</li>
          <li>Blog</li>
          <li>Əlaqə</li>
        </ul>
        <button className="new-ad-btn">+ Yeni elan yerləşdir</button>
      </nav>
    </header>
  );
};

export default Header;