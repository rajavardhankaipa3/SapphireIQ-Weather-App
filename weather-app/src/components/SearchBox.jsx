import { useState } from "react";
import { TextField, Button } from "@mui/material";
function SearchBox()
{
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  function handleChange(event)
  {
    setCity(event.target.value);
    setError(""); 
  }
  function handleSubmit(event)
  {
    event.preventDefault();
    if (city.trim() === "")
    {
      setError("Please enter a city name");
      return;
    }

    if (city.trim().length < 2)
    {
      setError("Enter at least 2 characters");
      return;
    }

    setError("");
    console.log(city.trim());
    alert("Searching weather for " + city.trim());
  }
  return(
    <div>
      <h2>Search Weather</h2>
      <TextField
        label="Enter city name"
        variant="outlined"
        value={city}
        onChange={handleChange}
      />
      <Button variant="contained">
        Search
      </Button>
      <p>Selected city: {city}</p>
    </div>
  );
}
export default SearchBox;