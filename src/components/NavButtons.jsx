export function NavButtons({ editMode, toggleEditMode }) {
  return (
    <>
      <ul className="nav-buttons">
        <li>
          <button onClick={toggleEditMode}>
            {editMode ? "Preview" : "Edit"}
          </button>
        </li>
      </ul>
    </>
  );
}
