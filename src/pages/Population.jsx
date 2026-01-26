import { useState } from "react";
import axios from "axios";

export default function Population() {
  const [city, setCity] = useState("");
  const [population, setPopulation] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getPopulation() {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    setPopulation(null);

    try {
      const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            city: city,
            format: "json",
            addressdetails: 1,
            extratags: 1
          }
        }
      );

      if (response.data.length === 0) {
        alert("City not found");
        setLoading(false);
        return;
      }

      const place = response.data[0];

      const pop =
        place.extratags?.population ||
        place.address?.population ||
        null;

      if (!pop) {
        alert("Population data not available for this city");
      } else {
        setPopulation(pop);
      }
    } catch (error) {
      alert("Error fetching population data");
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>City Population Finder</h2>

      <input
        type="text"
        placeholder="Enter city name (e.g. Guntur)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: "10px" }}
      />

      <button onClick={getPopulation}>
        {loading ? "Searching..." : "Find Population"}
      </button>

      <br /><br />

      {population && (
        <h3>
          Population of{" "}
          <span style={{ color: "cyan" }}>{city}</span> is{" "}
          <span style={{ color: "yellow" }}>{population}</span>
        </h3>
      )}
    </div>
  );
}
