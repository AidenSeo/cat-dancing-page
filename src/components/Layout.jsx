import React from 'react';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="layout-header">
        <h1>🐱 고양이 댄스 파티</h1>
        <p>클릭해서 고양이와 함께 춤춰요!</p>
      </header>

      <main className="layout-main">
        {children}
      </main>

      <footer className="layout-footer">
        <p>Made with ❤️ &amp; React</p>
      </footer>
    </div>
  );
}
