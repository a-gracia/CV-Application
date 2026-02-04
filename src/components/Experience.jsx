import { useState } from "react";
import { ExperienceItem } from "./ExperienceItem";

export function Experience({ editMode }) {
  let [experienceList, setExperienceList] = useState({
    0: {
      company: "Company 1",
      position: "Position 1",
      startDate: "2001-01-01",
      endDate: "2003-01-01",
      location: "Bogotá",
      responsibilities: "Description of main responsibilities",
    },
    1: {
      company: "Company 2",
      position: "Position 2",
      startDate: "2001-01-01",
      endDate: "2003-01-01",
      location: "New York City",
      responsibilities: "Description of main responsibilities",
    },
  });

  let editEducation = (e, id) => {
    e.preventDefault();

    let data = { ...experienceList[id] };
    let inputName = e.target.getAttribute("name");

    data[inputName] = e.target.value;

    setExperienceList({ ...experienceList, [id]: data });
  };

  let addEducation = (e) => {
    e.preventDefault();
    let id = crypto.randomUUID();
    let data = {
      company: "New company",
      position: "New position",
      startDate: "2025-01-01",
      endDate: "2026-01-01",
      location: "location",
      responsibilities: "Description of main responsibilities",
    };

    setExperienceList({ ...experienceList, [id]: data });
  };

  let removeEducation = (e, id) => {
    e.preventDefault();

    let data = { ...experienceList };
    delete data[id];

    setExperienceList({ ...data });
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

  const education = Object.entries(experienceList).map(([key, value]) => (
    <ExperienceItem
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
      <h2>Experience</h2>
      {education}

      {editMode ? addEducationButton : null}
    </div>
  );
}
