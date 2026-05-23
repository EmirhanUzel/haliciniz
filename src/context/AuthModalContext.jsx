import { createContext, useContext, useState } from 'react';

const AuthModalContext = createContext(null);

export const AuthModalProvider = ({ children }) => {
  const [acik, setAcik] = useState(false);
  const [sekme, setSekme] = useState('giris');

  const ac = (s = 'giris') => { setSekme(s); setAcik(true); };
  const kapat = () => setAcik(false);

  return (
    <AuthModalContext.Provider value={{ acik, sekme, setSekme, ac, kapat }}>
      {children}
    </AuthModalContext.Provider>
  );
};

export const useAuthModal = () => useContext(AuthModalContext);
