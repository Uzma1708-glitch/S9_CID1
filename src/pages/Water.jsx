import { useState } from "react";
import axios from "axios";

export default function Water() {
  const [city, setCity] = useState("");
  const [waterData, setWaterData] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getWaterResources() {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    setWaterData([]);

    try {
      // STEP 1: Get city coordinates
      const geoRes = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: city + ", India",
            format: "json",
            limit: 1
          }
        }
      );

      if (geoRes.data.length === 0) {
        alert("City not found");
        setLoading(false);
        return;
      }

      const { lat, lon } = geoRes.data[0];

      // STEP 2: Find water resources around city (15km radius)
      const query = `
        [out:json];
        (
          way["waterway"="river"](around:15000,${lat},${lon});
          way["natural"="water"](around:15000,${lat},${lon});
          relation["natural"="water"](around:15000,${lat},${lon});
        );
        out tags;
      `;

      const waterRes = await axios.post(
        "https://overpass-api.de/api/interpreter",
        query,
        { headers: { "Content-Type": "text/plain" } }
      );

      if (waterRes.data.elements.length === 0) {
        alert("No water resources found near this city");
        setLoading(false);
        return;
      }

      const results = waterRes.data.elements.map((item) => ({
        name: item.tags?.name || "Unnamed Water Resource",
        type:
          item.tags?.waterway ||
          item.tags?.natural ||
          "water body"
      }));

      setWaterData(results);
    } catch (error) {
      console.error(error);
      alert("Error fetching water resources");
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Water Resources by City</h2>

      <input
        type="text"
        placeholder="Enter city name (e.g. Vijayawada)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", width: "260px", marginRight: "10px" }}
      />

      <button onClick={getWaterResources}>
        {loading ? "Searching..." : "Find Water Resources"}
      </button>

      <br /><br />

      {waterData.length > 0 && (
        <div>
          <h3>City: {city}</h3>
          <ul>
            {waterData.map((item, index) => (
              <li key={index}>
                🌊 {item.name} ({item.type})
              </li>
            ))}
          </ul>

          <p>
            🚰 Groundwater Status:{" "}
            <strong>Not available via public APIs</strong>
          </p>
        </div>
      )}
    </div>
  );
}
