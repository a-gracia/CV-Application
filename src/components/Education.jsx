import { useState } from "react";
import { EducationItem } from "./EducationItem";

export function Education({ editMode }) {
  let [educationList, setEducationList] = useState({
    0: {
      university: "Colegio de estudios superiores de administración",
      program: "Master of Business Administration",
      startDate: "2001-01-01",
      endDate: "2003-01-01",
      city: "Bogotá",
    },
    1: {
      university: "Universidad de Los Andes",
      program: "Civil Engineering",
      startDate: "1995-01-01",
      endDate: "2000-01-01",
      city: "Bogotá",
    },
  });

  let editEducation = (e, id) => {
    e.preventDefault();

    let data = { ...educationList[id] };
    let inputName = e.target.getAttribute("name");

    data[inputName] = e.target.value;

    setEducationList({ ...educationList, [id]: data });
  };

  let addEducation = (e) => {
    e.preventDefault();
    let id = crypto.randomUUID();
    let data = {
      university: "New uni",
      program: "New program",
      startDate: "2025-01-01",
      endDate: "2026-01-01",
      city: "City",
    };

    setEducationList({ ...educationList, [id]: data });
  };

  let removeEducation = (e, id) => {
    e.preventDefault();

    let data = { ...educationList };
    delete data[id];

    setEducationList({ ...data });
  };

  let addEducationButton = (
    <>
      <button
        onClick={(e) => {
          addEducation(e);
        }}
      >
        Add new education
      </button>
    </>
  );

  const education = Object.entries(educationList).map(([key, value]) => (
    <EducationItem
      key={key}
      {...value}
      id={key}
      editMode={editMode}
      onChange={editEducation}
      remove={removeEducation}
    />
  ));

  return (
    <div className="education">
      <h2>Education</h2>
      {education}

      {editMode ? addEducationButton : null}
    </div>
  );
}
