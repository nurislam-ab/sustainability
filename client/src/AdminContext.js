import React, { useState, createContext } from 'react';

const AdminContext = createContext({
  isAdmin: false,
  setIsAdmin: () => {},
  selectedCompanyId: null,
  setSelectedCompanyId: () => {},
});

const AdminProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(true);
  const [selectedCompanyId, setSelectedCompanyId] = useState(1);

  const value = {
    isAdmin,
    setIsAdmin,
    selectedCompanyId,
    setSelectedCompanyId,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
    
  );
};

export { AdminContext, AdminProvider };
