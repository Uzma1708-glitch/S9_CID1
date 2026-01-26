import { useState } from "react";
import axios from "axios";

export default function Gender() {
  const [city, setCity] = useState("");
  const [genderData, setGenderData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getGenderPopulation() {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    setGenderData(null);

    try {
      // World Bank API (India – latest available year)
      const maleRes = await axios.get(
        "https://api.worldbank.org/v2/country/IND/indicator/SP.POP.TOTL.MA.IN",
        { params: { format: "json", per_page: 1 } }
      );

      const femaleRes = await axios.get(
        "https://api.worldbank.org/v2/country/IND/indicator/SP.POP.TOTL.FE.IN",
        { params: { format: "json", per_page: 1 } }
      );

      const male = maleRes.data[1][0].value;
      const female = femaleRes.data[1][0].value;

      setGenderData({
        male,
        female
      });
    } catch (error) {
      alert("Error fetching gender population data");
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gender Population</h2>

      <input
        type="text"
        placeholder="Enter city name (e.g. Guntur)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", width: "260px", marginRight: "10px" }}
      />

      <button onClick={getGenderPopulation}>
        {loading ? "Loading..." : "Get Gender Population"}
      </button>

      <br /><br />

      {genderData && (
        <div>
          <h3>Country: India</h3>
          <p>👨 Male Population: {genderData.male.toLocaleString()}</p>
          <p>👩 Female Population: {genderData.female.toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}
