export function EducationItem({
  university,
  program,
  startDate,
  endDate,
  city,
  id,
  editMode,
  onChange,
  remove,
}) {
  if (editMode) {
    return (
      <div className="education-item">
        <div>
          <input
            type="text"
            name="program"
            id="program"
            value={program}
            onChange={(e) => onChange(e, id)}
          />
          <input
            type="text"
            name="university"
            id="university"
            value={university}
            onChange={(e) => onChange(e, id)}
          />
        </div>

        <div>
          <div>
            <input
              type="date"
              name="startDate"
              id="startDate"
              value={startDate}
              onChange={(e) => onChange(e, id)}
            />
            <input
              type="date"
              name="endDate"
              id="endDate"
              value={endDate}
              onChange={(e) => onChange(e, id)}
            />
          </div>
          <input
            type="text"
            name="city"
            id="city"
            value={city}
            onChange={(e) => onChange(e, id)}
          />
        </div>
        <button onClick={(e) => remove(e, id)}>Remove</button>
      </div>
    );
  }
  return (
    <div className="education-item">
      <div>
        <p>
          <strong>{program}</strong>
        </p>
        <p>{university}</p>
      </div>
      <div>
        <p>{startDate + " - " + endDate}</p>
        <p>{city}</p>
      </div>
    </div>
  );
}
