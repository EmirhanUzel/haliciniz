import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [kullanici, setKullanici] = useState(
    JSON.parse(localStorage.getItem('kullanici')) || null
  );

  const girisYap = (token, kullaniciData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('kullanici', JSON.stringify(kullaniciData));
    setKullanici(kullaniciData);
  };

  const cikisYap = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('kullanici');
    setKullanici(null);
  };

  return (
    <AuthContext.Provider value={{ kullanici, girisYap, cikisYap }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);