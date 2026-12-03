import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import MyContext from './MyContext';
import Adddetails from './Adddetails';
import { loadThemeFromStorage, saveThemeToStorage } from './utils/storage';

function App() {
  const [theme, setTheme] = useState(() => loadThemeFromStorage());
  const [color, setColor] = useState(() =>
    loadThemeFromStorage() === 'dark' ? '#11131B' : '#FAF8FF',
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveThemeToStorage(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      setColor(next === 'dark' ? '#11131B' : '#FAF8FF');
      return next;
    });
  };

  return (
    <MyContext.Provider value={{ color, setColor, theme, toggleTheme }}>
      <div
        data-theme={theme}
        style={{ backgroundColor: color }}
        className="app-shell"
      >
        <Navbar />
        <Adddetails />
      </div>
    </MyContext.Provider>
  );
}

export default App;
