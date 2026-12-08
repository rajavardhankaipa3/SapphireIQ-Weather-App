import { Container, Typography } from "@mui/material";
import ButtonTest from "./components/ButtonTest";
import "./App.css";

function App() {
  return (
    <Container maxWidth="sm" className="app">
      <Typography
        variant="h3"
        component="h1"
        color="primary"
        fontWeight="bold"
        gutterBottom
      >
        Weather Application
      </Typography>

      <Typography variant="subtitle1" color="text.secondary">
        Get weather information for any city
      </Typography>

      <ButtonTest />
    </Container>
  );
}

export default App;