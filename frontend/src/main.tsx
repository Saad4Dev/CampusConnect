import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#63d6b4", contrastText: "#0b1818" },
    secondary: { main: "#63d6b4", contrastText: "#0b1818" },
    background: { default: "#10171e", paper: "#182129" },
    text: { primary: "#edf2f5", secondary: "#97a8b7" },
  },
  typography: {
    fontFamily: '"IBM Plex Sans", system-ui, sans-serif',
    h3: { fontWeight: 650 },
    h4: { fontWeight: 650 },
    h5: { fontWeight: 650 },
    h6: { fontWeight: 650 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          padding: "10px 18px",
          boxShadow: "none",
        },
        outlined: { borderColor: "#34424d", color: "#d8e3eb" },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: "none", boxShadow: "none" } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          background: "#111b23",
          "& fieldset": { borderColor: "#34424d" },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: "1px solid #2a3640", color: "#c8d3dd" },
        head: {
          background: "#111b23",
          color: "#94a6b5",
          fontSize: 11,
          letterSpacing: ".07em",
          textTransform: "uppercase",
        },
      },
    },
    MuiTab: { styleOverrides: { root: { textTransform: "none" } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 6, fontSize: 11 } } },
  },
});
createRoot(document.getElementById("root")!).render(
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
);
