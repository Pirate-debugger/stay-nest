'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'signup'
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Check session on mount and load appropriate favorites
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setFavorites(data.user.favorites || []);
        } else {
          // Fallback to localStorage for guest favorites
          const localFavs = localStorage.getItem('staynest-favorites');
          if (localFavs) {
            setFavorites(JSON.parse(localFavs));
          }
        }
      } catch (err) {
        console.error('Session check failed:', err);
        const localFavs = localStorage.getItem('staynest-favorites');
        if (localFavs) {
          setFavorites(JSON.parse(localFavs));
        }
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = (userData) => {
    setUser(userData);
    setFavorites(userData.favorites || []);
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout API failed:', err);
    }
    setUser(null);
    
    // Load guest favorites from localStorage on logout
    const localFavs = localStorage.getItem('staynest-favorites');
    if (localFavs) {
      setFavorites(JSON.parse(localFavs));
    } else {
      setFavorites([]);
    }
  };

  const toggleFavorite = async (propertyId) => {
    const numericId = Number(propertyId);
    if (user) {
      try {
        const res = await fetch('/api/favorites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ propertyId: numericId }),
        });
        if (res.ok) {
          const data = await res.json();
          setFavorites(data.favorites || []);
        }
      } catch (err) {
        console.error('Failed to toggle favorite on server:', err);
      }
    } else {
      // Guest user - use localStorage
      setFavorites((prev) => {
        const updated = prev.includes(numericId)
          ? prev.filter((id) => id !== numericId)
          : [...prev, numericId];
        localStorage.setItem('staynest-favorites', JSON.stringify(updated));
        return updated;
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        authModalOpen,
        setAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        selectedPlan,
        setSelectedPlan,
        favorites,
        toggleFavorite,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
