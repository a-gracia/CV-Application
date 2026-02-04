import { useState } from "react";
import { Navbar } from "./Navbar";
import { CVBody } from "./CVBody";

export function App() {
  let [editMode, setEditMode] = useState(false);

  let toggleEditMode = (e) => {
    e.preventDefault();
    setEditMode(editMode === false);
  };

  return (
    <>
      <Navbar editMode={editMode} toggleEditMode={toggleEditMode} />
      <CVBody editMode={editMode} />
    </>
  );
}
