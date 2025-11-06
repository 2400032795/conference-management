import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({ role: 'user' }); // default role: user

  const toggleRole = () => {
    setUser((prev) => ({
      role: prev.role === 'admin' ? 'user' : 'admin',
    }));
  };

  return (
    <UserContext.Provider value={{ user, toggleRole }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
