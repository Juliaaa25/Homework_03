import { useState } from "react";

export default function SpaceMissionForm() {
  const [name, setName] = useState("");
  const [planet, setPlanet] = useState("Mars");
  return (
    <div>
      <h2>Space Mission Registration</h2>

      {/* Инпут для имени */}
      <div>
        <label>
          Astronaut name:{" "}
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
          />
        </label>
      </div>

      {/* Селект для планеты */}
      <div>
        <label>
          Destination planet:{" "}
          <select
            value={planet}
            onChange={(event) => setPlanet(event.target.value)}
          >
            <option value="Mars">Mars</option>
            <option value="Venus">Venus</option>
            <option value="Jupiter">Jupiter</option>
            <option value="Saturn">Saturn</option>
          </select>
        </label>
      </div>

      {/* Условный рендеринг */}
      <div style={{ marginTop: "1rem" }}>
        {name.trim() === "" ? (
          <p>Please enter your name to begin your mission.</p>
        ) : (
          <p>
            Astronaut {name} is headed to {planet}!
          </p>
        )}
      </div>
    </div>
  );
}
