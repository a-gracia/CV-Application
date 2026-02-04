import { useState } from "react";

export function Email({ editMode }) {
  let [email, setEmail] = useState("john.doe@example.com");

  if (editMode) {
    return (
      <input
        type="email"
        name="email-input"
        id="email-input"
        className="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    );
  }
  return <p className="email">{email}</p>;
}
