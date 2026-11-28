import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Method from "./components/Method";
import Audience from "./components/Audience";
import Packages from "./components/Packages";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Services from "./components/Services";

const theme = createTheme({
  palette: {
    primary: { main: "#14304a", contrastText: "#eef1ec" },
    secondary: { main: "#b3263e", contrastText: "#ffffff" },
    background: { default: "#eef1ec", paper: "#eef1ec" },
    text: { primary: "#17212b", secondary: "#14304a" },
  },
  typography: {
    fontFamily: '"IBM Plex Sans", system-ui, sans-serif',
    body1: { fontSize: "1.0625rem", lineHeight: 1.625 },
    button: { textTransform: "none", fontWeight: 500 },
  },
  shape: { borderRadius: 4 },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header />
      <Box component="main">
        <Hero />
        <Audience />
        <Services />
        <Method />
        <Packages />
        <Contact />
      </Box>
      <Footer />
    </ThemeProvider>
  );
}
