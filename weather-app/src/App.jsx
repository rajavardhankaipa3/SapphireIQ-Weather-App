import "./App.css";
import {Typography} from "@mui/material";
import SearchBox from "./components/SearchBox";
function App()
{
  return (
    <div className="app">
      <Typography variant="h3" color="primary">
        Weather Application
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Get weather information for any city
      </Typography>
      <SearchBox />
    </div>
  );
}
export default App;