import { FullName } from "./FullName";
import { Email } from "./Email";
import { Telephone } from "./Telephone";
import { Education } from "./Education";

export function CVBody({ editMode }) {
  return (
    <div className="cv">
      <FullName editMode={editMode} />
      <Email editMode={editMode} />
      <Telephone editMode={editMode} />
      <hr />
      <Education editMode={editMode} />
    </div>
  );
}
