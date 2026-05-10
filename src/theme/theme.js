import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#C89B6D',
      light: '#E0BA94',
      dark: '#A07840',
      contrastText: '#1F1F1F',
    },
    secondary: {
      main: '#F8E7D3',
      light: '#FDF5EE',
      dark: '#D4B99A',
      contrastText: '#1F1F1F',
    },
    background: {
      default: '#0D0D0D',
      paper: '#161616',
    },
    text: {
      primary: '#F0EAE1',
      secondary: '#A89880',
    },
    divider: 'rgba(200, 155, 109, 0.15)',
    success: { main: '#4CAF50' },
    warning: { main: '#FF9800' },
    error: { main: '#E53935' },
  },
  typography: {
    fontFamily: "'Jost', sans-serif",
    h1: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 300,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 300,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 400,
    },
    h4: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 500,
    },
    h5: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 500,
    },
    h6: {
      fontFamily: "'Jost', sans-serif",
      fontWeight: 500,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
    },
    button: {
      fontFamily: "'Jost', sans-serif",
      fontWeight: 500,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    },
    overline: {
      fontFamily: "'Jost', sans-serif",
      letterSpacing: '0.2em',
    },
  },
  shape: { borderRadius: 2 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 1,
          padding: '10px 28px',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
        },
        contained: {
          background: 'linear-gradient(135deg, #C89B6D 0%, #A07840 100%)',
          boxShadow: '0 4px 20px rgba(200,155,109,0.3)',
          '&:hover': {
            background: 'linear-gradient(135deg, #D4AE82 0%, #B08950 100%)',
            boxShadow: '0 6px 30px rgba(200,155,109,0.5)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          borderColor: '#C89B6D',
          color: '#C89B6D',
          '&:hover': {
            borderColor: '#E0BA94',
            backgroundColor: 'rgba(200,155,109,0.08)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: '#1A1A1A',
          border: '1px solid rgba(200,155,109,0.12)',
          transition: 'all 0.3s ease',
          '&:hover': {
            border: '1px solid rgba(200,155,109,0.4)',
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,155,109,0.2)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontFamily: "'Jost', sans-serif",
          letterSpacing: '0.08em',
          fontSize: '0.7rem',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#0F0F0F',
          borderRight: '1px solid rgba(200,155,109,0.15)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(10,10,10,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(200,155,109,0.15)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(200,155,109,0.1)',
          fontFamily: "'Jost', sans-serif",
        },
        head: {
          color: '#C89B6D',
          fontWeight: 600,
          letterSpacing: '0.1em',
          fontSize: '0.7rem',
          textTransform: 'uppercase',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 10, backgroundColor: 'rgba(200,155,109,0.15)' },
        bar: { background: 'linear-gradient(90deg, #C89B6D, #E0BA94)' },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: 'rgba(200,155,109,0.3)' },
            '&:hover fieldset': { borderColor: '#C89B6D' },
            '&.Mui-focused fieldset': { borderColor: '#C89B6D' },
          },
          '& .MuiInputLabel-root.Mui-focused': { color: '#C89B6D' },
        },
      },
    },
  },
});

export default theme;
