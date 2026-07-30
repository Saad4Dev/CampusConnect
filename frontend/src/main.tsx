import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'

import App from './App'
import { AuthProvider } from './context/AuthContext'
import './index.css'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#0f172a',
      light: '#1d4ed8',
      contrastText: '#f8fafc',
    },
    secondary: {
      main: '#fbbf24',
      light: '#fde68a',
      contrastText: '#0b1220',
    },
    background: {
      default: '#050b15',
      paper: 'rgba(9, 15, 28, 0.84)',
    },
    text: {
      primary: '#f8fafc',
      secondary: '#a7b4c7',
    },
  },
  typography: {
    fontFamily: '"IBM Plex Sans", sans-serif',
    h3: {
      fontFamily: '"Outfit", sans-serif',
      letterSpacing: '-0.04em',
      fontWeight: 800,
    },
    h4: {
      fontFamily: '"Outfit", sans-serif',
      letterSpacing: '-0.03em',
      fontWeight: 800,
    },
    h5: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
    },
    h6: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 20,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          textTransform: 'none',
          fontWeight: 700,
          paddingInline: 18,
          paddingBlock: 12,
          boxShadow: 'none',
          color: '#f8fafc',
          transition:
            'transform 180ms ease, border-color 180ms ease, background 180ms ease, box-shadow 180ms ease, color 180ms ease',
          '&:focus-visible': {
            outline: '2px solid rgba(251, 191, 36, 0.78)',
            outlineOffset: 3,
          },
          '&.Mui-disabled': {
            color: 'rgba(226, 232, 240, 0.42)',
            borderColor: 'rgba(226, 232, 240, 0.1)',
            background: 'rgba(148, 163, 184, 0.06)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
          color: '#0b1220',
          boxShadow: '0 16px 34px rgba(251, 191, 36, 0.18)',
          '&:hover': {
            background: 'linear-gradient(135deg, #ffd75f 0%, #fbbf24 100%)',
            boxShadow: '0 20px 40px rgba(251, 191, 36, 0.24)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          color: '#e7eef9',
          borderColor: 'rgba(231, 238, 249, 0.28)',
          background: 'rgba(226, 232, 240, 0.07)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
          '&:hover': {
            color: '#ffffff',
            borderColor: 'rgba(251, 191, 36, 0.62)',
            background: 'rgba(251, 191, 36, 0.12)',
            boxShadow: '0 14px 30px rgba(0, 0, 0, 0.22)',
            transform: 'translateY(-1px)',
          },
        },
        text: {
          color: '#dbe7f7',
          '&:hover': {
            color: '#ffffff',
            background: 'rgba(255, 255, 255, 0.07)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(9, 15, 28, 0.84)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundColor: 'rgba(8, 14, 27, 0.96) !important',
          backdropFilter: 'blur(24px) saturate(120%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 18,
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.45)',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          margin: '4px 8px',
          padding: '10px 14px',
          fontSize: '0.88rem',
          color: '#a7b4c7',
          transition: 'all 150ms ease',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            color: '#ffffff',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(251, 191, 36, 0.14) !important',
            color: '#fbbf24',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: 'rgba(251, 191, 36, 0.20) !important',
            },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(12px)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.03)',
          transition: 'border-color 180ms ease, background 180ms ease, box-shadow 180ms ease',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.08)',
          },
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.04)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(251, 191, 36, 0.28)',
          },
          '&.Mui-focused': {
            background: 'rgba(5, 10, 20, 0.6)',
            boxShadow: '0 0 20px rgba(251, 191, 36, 0.08)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#fbbf24',
            borderWidth: 1.5,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: '#a7b4c7',
          '&.Mui-focused': {
            color: '#fbbf24',
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        icon: {
          color: '#a7b4c7',
          transition: 'color 180ms ease',
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(5, 10, 20, 0.45) !important',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08) !important',
          borderRadius: '24px !important',
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.25)',
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-root': {
            backgroundColor: 'rgba(8, 14, 27, 0.96) !important',
            borderBottom: '2px solid rgba(255, 255, 255, 0.08) !important',
            fontWeight: 700,
            textTransform: 'uppercase',
            fontSize: '0.72rem',
            letterSpacing: '0.08em',
            color: '#a7b4c7',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(255, 255, 255, 0.04) !important',
          padding: '14px 18px',
          color: '#f8fafc',
          fontSize: '0.84rem',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 150ms ease',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.02) !important',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 52,
        },
        indicator: {
          height: 3,
          borderRadius: 999,
          backgroundColor: '#fbbf24',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          minHeight: 52,
          color: '#a7b4c7',
          fontWeight: 700,
          letterSpacing: 0,
          paddingInline: 18,
          '&.Mui-selected': {
            color: '#f8fafc',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 700,
          letterSpacing: '0.01em',
          height: 32,
        },
        colorSecondary: {
          color: '#0b1220',
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          marginBottom: 8,
          padding: '14px 16px',
          color: '#a7b4c7',
          transition: 'transform 180ms ease, background-color 180ms ease, color 180ms ease',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            color: '#f8fafc',
            transform: 'translateX(2px)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(251, 191, 36, 0.12)',
            color: '#f8fafc',
            boxShadow: 'inset 0 0 0 1px rgba(251, 191, 36, 0.18)',
          },
          '&.Mui-selected:hover': {
            backgroundColor: 'rgba(251, 191, 36, 0.16)',
          },
        },
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 42,
          color: 'inherit',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
