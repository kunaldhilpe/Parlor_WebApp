import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme/theme';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import Services from './pages/Services';
import Clients from './pages/Clients';
import Analytics from './pages/Analytics';
import ContactUs from './pages/ContactUs';
import Gallery from './pages/Gallery';


// Wrapper component to use useLocation hook
function AppContent() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  
  // Determine active menu based on current path
  const getActiveMenuFromPath = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.includes('/appointments')) return 'Appointments';
    if (path.includes('/clients')) return 'Clients';
    if (path.includes('/services')) return 'Salon Services';
    if (path.includes('/analytics')) return 'Analytics';
    if (path.includes('/payments')) return 'Payments';
    if (path.includes('/contact')) return 'Contact Us';
    if (path.includes('/gallery')) return 'Gallery';
    return 'Dashboard';
  };

  return (
    <Box sx={{
      display: 'flex',
      minHeight: '100vh',
      background: '#0D0D0D',
      backgroundImage: `
        radial-gradient(ellipse at 80% 0%, rgba(200,155,109,0.04) 0%, transparent 50%),
        radial-gradient(ellipse at 0% 100%, rgba(200,155,109,0.02) 0%, transparent 40%)
      `,
    }}>
      <Sidebar
        activeMenu={getActiveMenuFromPath()}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <Box sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        minWidth: 0, 
        height: '100vh',
        overflow: 'hidden'
      }}>
        <TopBar
          onMenuClick={() => setMobileOpen(true)}
          activeMenu={getActiveMenuFromPath()}
        />
        <Box sx={{
          flex: 1,
          overflow: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 3 },
          '&::-webkit-scrollbar': { width: 6 },
          '&::-webkit-scrollbar-track': { background: 'transparent' },
          '&::-webkit-scrollbar-thumb': { background: 'rgba(200,155,109,0.3)', borderRadius: 3 },
        }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/services" element={<Services />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}