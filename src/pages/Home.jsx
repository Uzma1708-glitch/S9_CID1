import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Overlay */}
      <div style={styles.overlay}>
        <h1 style={styles.title}>City Information Portal</h1>
        <p style={styles.subtitle}>
          Select a service to explore city details
        </p>

        <div style={styles.card}>
          <button style={styles.button} onClick={() => navigate("/weather")}>
            🌦 Weather
          </button>

          <button style={styles.button} onClick={() => navigate("/water")}>
            🌊 Water Resources
          </button>

          <button style={styles.button} onClick={() => navigate("/education")}>
            🎓 Education
          </button>

          <button style={styles.button} onClick={() => navigate("/population")}>
            🧍 Population
          </button>

          <button style={styles.button} onClick={() => navigate("/gender")}>
            👨‍👩‍👧 Gender Statistics
          </button>

          <button style={styles.button} onClick={() => navigate("/food")}>
            🍲 Food Recipes
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
   backgroundImage: "url('/images/wp.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  },

  overlay: {
    minHeight: "100vh",
    backgroundColor: "rgba(0,0,0,0.6)", // 👈 dark overlay
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white"
  },

  title: {
    fontSize: "38px",
    marginBottom: "10px"
  },

  subtitle: {
    marginBottom: "30px",
    color: "#e0e0e0"
  },

  card: {
    background: "rgba(17, 24, 39, 0.95)",
    padding: "30px",
    borderRadius: "15px",
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
    width: "420px",
    boxShadow: "0 0 25px rgba(0,0,0,0.7)"
  },

  button: {
    padding: "15px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    color: "white",
    fontWeight: "bold"
  }
};
