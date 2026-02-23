import { useState } from "react";
import axios from "axios";

export default function Population() {
  const [country, setCountry] = useState("");
  const [population, setPopulation] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getPopulation() {
    if (!country) {
      alert("Please enter a country name");
      return;
    }

    setLoading(true);
    setPopulation(null);

    try {
      const response = await axios.get(
        `https://restcountries.com/v3.1/name/${country}`
      );

      if (!response.data || response.data.length === 0) {
        alert("Country not found");
        setLoading(false);
        return;
      }

      const countryData = response.data[0];
      setPopulation(countryData.population);
    } catch (error) {
      alert("Error fetching population data");
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Country Population Finder</h2>

      <input
        type="text"
        placeholder="Enter country name (e.g. India)"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: "10px" }}
      />

      <button onClick={getPopulation}>
        {loading ? "Searching..." : "Find Population"}
      </button>

      <br /><br />

      {population && (
        <h3>
          Population of{" "}
          <span style={{ color: "cyan" }}>{country}</span> is{" "}
          <span style={{ color: "yellow" }}>
            {population.toLocaleString()}
          </span>
        </h3>
      )}
    </div>
  );
}
