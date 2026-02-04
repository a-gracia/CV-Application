import { Logo } from "./Logo";
import { NavButtons } from "./NavButtons";
export function Navbar({ editMode, toggleEditMode }) {
  return (
    <>
      <nav>
        <Logo />
        <NavButtons editMode={editMode} toggleEditMode={toggleEditMode} />
      </nav>
    </>
  );
}
