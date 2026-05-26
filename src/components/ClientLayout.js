'use client';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ClientLayout({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </AuthProvider>
    </ThemeProvider>
  );
}
