import React from 'react';
import Dashboard from './components/Dashboard';
import './styles/app.css';

export default function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">
          <h1 className="title">Creative Upaay</h1>
          <p className="subtitle">Dashboard — Task Manager</p>
        </div>
      </header>

      <main className="app-main">
        <Dashboard />
      </main>
    </div>
  );
}
