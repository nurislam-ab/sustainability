import React, { useState, createContext } from 'react';

const AdminContext = createContext();

const AdminProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(true);

  return (
    <AdminContext.Provider value={[isAdmin, setIsAdmin]}>
      {children}
    </AdminContext.Provider>
  );
};

export { AdminContext, AdminProvider };
