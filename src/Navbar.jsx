import React, { useContext } from 'react';
import MyContext from './MyContext';
import { GraduationCapIcon, MoonIcon, SunIcon } from './components/Icons';
import './Style.css';

function Navbar() {
  const { theme, toggleTheme } = useContext(MyContext);
  const isDark = theme === 'dark';

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="navbar-logo-badge">
            <GraduationCapIcon className="icon-md" />
          </div>
          <div>
            <h1 className="navbar-title">Student Task Manager</h1>
          </div>
        </div>

        <div className="navbar-actions">
          <div className="navbar-workspace-pill">
            <span className="navbar-status-dot" aria-hidden="true" />
            <span className="navbar-workspace-label">Academic Workspace</span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="navbar-theme-toggle"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? (
              <SunIcon className="icon-sm" />
            ) : (
              <MoonIcon className="icon-sm" />
            )}
            <span className="navbar-theme-label">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
