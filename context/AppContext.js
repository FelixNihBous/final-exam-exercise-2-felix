import React, { createContext, useState, useContext } from 'react';

// 1. Create the Context
const AppContext = createContext();

// 2. Custom hook for easy consumption
export const useAppContext = () => {
  return useContext(AppContext);
};

// 3. The Provider component
export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('Guest');
  const [selectedCategory, setSelectedCategory] = useState(null); // Used for book filtering

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const login = (name) => {
    setIsLoggedIn(true);
    setUserName(name);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserName('Guest');
    setSelectedCategory(null);
  };

  const contextValue = {
    theme,
    toggleTheme,
    isLoggedIn,
    login,
    logout,
    userName,
    selectedCategory,
    setSelectedCategory,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};
