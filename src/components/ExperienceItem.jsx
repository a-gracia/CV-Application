export function ExperienceItem({
  company,
  position,
  startDate,
  endDate,
  location,
  responsibilities,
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
            name="position"
            id="position"
            value={position}
            onChange={(e) => onChange(e, id)}
          />
          <input
            type="text"
            name="company"
            id="company"
            value={company}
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
            name="location"
            id="location"
            value={location}
            onChange={(e) => onChange(e, id)}
          />
        </div>
        <textarea
          name="responsibilities"
          id="responsibilities"
          value={responsibilities}
          onChange={(e) => onChange(e, id)}
        ></textarea>

        <button onClick={(e) => remove(e, id)}>Remove</button>
      </div>
    );
  }
  return (
    <div>
      <div className="education-item">
        <div>
          <p>
            <strong>{position}</strong>
          </p>
          <p>{company}</p>
        </div>
        <div>
          <p>{startDate + " - " + endDate}</p>
          <p>{location}</p>
        </div>
      </div>
      <p>{responsibilities}</p>
    </div>
  );
}
