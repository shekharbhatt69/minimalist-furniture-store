import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('courts_user');
    if (stored) setUser(JSON.parse(stored));
    
    // Default admin setup
    if (!localStorage.getItem('courts_users')) {
      localStorage.setItem('courts_users', JSON.stringify([
        { id: 1, name: "Admin", email: "admin@courts.com", password: "admin123", role: "admin", orders: [] }
      ]));
    }
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('courts_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    
    if (found) {
      setUser(found);
      localStorage.setItem('courts_user', JSON.stringify(found));
      return { success: true, role: found.role };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('courts_users') || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, message: "Email exists" };
    }
    
    const newUser = { id: Date.now(), name, email, password, role: "user", orders: [] };
    users.push(newUser);
    localStorage.setItem('courts_users', JSON.stringify(users));
    
    setUser(newUser);
    localStorage.setItem('courts_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('courts_user');
  };

  const addOrder = (order) => {
    if (!user) return;
    const users = JSON.parse(localStorage.getItem('courts_users') || '[]');
    const idx = users.findIndex(u => u.id === user.id);
    
    if (idx !== -1) {
      const newOrder = { ...order, id: Date.now(), date: new Date().toISOString(), status: "Processing" };
      users[idx].orders = [...(users[idx].orders || []), newOrder];
      localStorage.setItem('courts_users', JSON.stringify(users));
      
      const updated = { ...user, orders: users[idx].orders };
      setUser(updated);
      localStorage.setItem('courts_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);