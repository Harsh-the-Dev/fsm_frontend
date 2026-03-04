import { CssBaseline, ThemeProvider, createTheme } from "@mui/material"
import Box from "@mui/material/Box"

import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"

const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f0f4f8",
      paper: "#ffffff"
    },
    primary: {
      main: "#1e40af",
      light: "#60a5fa",
      dark: "#1e3a8a"
    },
    secondary: {
      main: "#059669",
      light: "#10b981",
      dark: "#047857"
    },
    success: {
      main: "#10b981"
    },
    warning: {
      main: "#f59e0b"
    },
    info: {
      main: "#3b82f6"
    },
    error: {
      main: "#ef4444"
    }
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
    h1: {
      fontSize: "2.5rem",
      fontWeight: 800,
      letterSpacing: "-0.02em"
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 700,
      letterSpacing: "-0.015em"
    },
    h3: {
      fontSize: "1.75rem",
      fontWeight: 700
    },
    h4: {
      fontSize: "1.5rem",
      fontWeight: 700
    },
    h5: {
      fontSize: "1.25rem",
      fontWeight: 600
    },
    h6: {
      fontSize: "1rem",
      fontWeight: 700
    },
    body1: {
      fontSize: "0.95rem",
      lineHeight: 1.6
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5
    }
  },
  shape: {
    borderRadius: 16
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 100%)",
          backdrop: "blur(10px)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 20px 40px rgba(15, 23, 42, 0.12)"
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 12,
          padding: "10px 24px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        }
      }
    }
  }
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          display: "flex",
          minHeight: "100vh"
        }}
      >
        <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: { xs: 0, md: "280px" },
          px: { xs: 1, sm: 2, md: 4, lg: 6 },
          py: { xs: 2, sm: 3, md: 5 },
          width: "100%",
          background: "linear-gradient(135deg, #f0f4f8 0%, #e8f0f8 100%)",
          minHeight: "100vh",
          transition: "all 0.3s ease",
          pt: { xs: "80px", sm: "70px", md: 5 }
        }}
      >
        <Dashboard />
      </Box>
      </Box>
    </ThemeProvider>
  )
}