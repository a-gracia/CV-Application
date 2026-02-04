import { useState } from "react";

export function Telephone({ editMode }) {
  let [telephone, setTelephone] = useState("3333333333");

  if (editMode) {
    return (
      <input
        type="tel"
        name="telephone-input"
        id="telephone-input"
        className="telephone"
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
      />
    );
  }
  return <p className="telephone">{telephone}</p>;
}
