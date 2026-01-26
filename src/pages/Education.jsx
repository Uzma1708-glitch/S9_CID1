import { useState } from "react";
import axios from "axios";

export default function Education() {
  const [city, setCity] = useState("");
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getInstitutions() {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    setInstitutions([]);

    try {
      // Overpass API query
      const query = `
        [out:json];
        area[name="${city}"]->.searchArea;
        (
          node["amenity"~"school|college|university"](area.searchArea);
          way["amenity"~"school|college|university"](area.searchArea);
        );
        out center;
      `;

      const response = await axios.post(
        "https://overpass-api.de/api/interpreter",
        query,
        { headers: { "Content-Type": "text/plain" } }
      );

      const results = response.data.elements.map((item) => ({
        name: item.tags?.name || "Unnamed Institution",
        type: item.tags?.amenity || "Education",
        lat: item.lat || item.center?.lat,
        lon: item.lon || item.center?.lon
      }));

      if (results.length === 0) {
        alert("No education institutions found for this city");
      }

      setInstitutions(results);
    } catch (error) {
      alert("Error fetching data");
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Education Institutions by City</h2>

      <input
        type="text"
        placeholder="Enter city name (e.g. Guntur)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", width: "260px", marginRight: "10px" }}
      />

      <button onClick={getInstitutions}>
        {loading ? "Searching..." : "Search"}
      </button>

      <br /><br />

      {institutions.length > 0 && (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Institution Name</th>
              <th>Type</th>
              <th>Latitude</th>
              <th>Longitude</th>
            </tr>
          </thead>

          <tbody>
            {institutions.map((inst, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{inst.name}</td>
                <td>{inst.type}</td>
                <td>{inst.lat}</td>
                <td>{inst.lon}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
