import "./App.css";
import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    principal: "",
    rate: "",
    time: ""
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const calculateSI = () => {
    const { principal, rate, time } = form;

    // Validation
    if (!principal || !rate || !time) {
      setError("All fields are required");
      setResult(null);
      return;
    }

    if (principal <= 0 || rate <= 0 || time <= 0) {
      setError("Enter positive values only");
      setResult(null);
      return;
    }

    setError("");

    const p = Number(principal);
    const r = Number(rate);
    const t = Number(time);

    const si = (p * r * t) / 100;
    const total = p + si;

    setResult({ si, total });
  };

  const resetForm = () => {
    setForm({ principal: "", rate: "", time: "" });
    setResult(null);
    setError("");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "60px" }}>
      
      <div style={{
        width: "320px",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        textAlign: "center",
        backgroundColor: "#fff"
      }}>
        
        <h2>Simple Interest Calculator</h2>

        <input
          type="number"
          name="principal"
          placeholder="Principal"
          value={form.principal}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="rate"
          placeholder="Rate (%)"
          value={form.rate}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="time"
          placeholder="Time (years)"
          value={form.time}
          onChange={handleChange}
        />
        <br /><br />

        <button onClick={calculateSI}>Calculate</button>
        <button onClick={resetForm} style={{ marginLeft: "10px" }}>
          Reset
        </button>

        {/* Error Message */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Result */}
        {result && (
          <div style={{ marginTop: "15px" }}>
            <h3>Interest: ₹{result.si}</h3>
            <h3>Total Amount: ₹{result.total}</h3>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;