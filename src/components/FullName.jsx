import { useState } from "react";

export function FullName({ editMode }) {
  let [name, setName] = useState("John Doe");

  if (editMode) {
    return (
      <input
        type="text"
        name="name-input"
        id="name-input"
        className="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    );
  }
  return <p className="name">{name}</p>;
}
