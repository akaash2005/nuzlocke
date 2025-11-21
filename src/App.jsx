// StartPage.jsx
import { useState } from "react";

export default function StartPage() {
  const [players, setPlayers] = useState(1);

  return (
    <div
      style={{
  height: "100vh",
  width: "100vw",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundImage: "url('https://wallpapers.com/images/featured/valorant-305kescxw5dpup7y.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center"
}}
    >
      <div
        style={{
          background: "rgba(0,0,0,0.4)",
          padding: "20px",
          borderRadius: "10px",
          color: "white"
        }}
      >
        <select
          value={players}
          onChange={(e) => setPlayers(e.target.value)}
        >
          {[1,2,3,4,5].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>

        <button onClick={() => console.log("players:", players)}>
          submit
        </button>
      </div>
    </div>
  );
}
