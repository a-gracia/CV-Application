import { FullName } from "./FullName";
import { Email } from "./Email";
import { Telephone } from "./Telephone";

export function CVBody({ editMode }) {
  return (
    <div className="cv">
      <FullName editMode={editMode} />
      <Email editMode={editMode} />
      <Telephone editMode={editMode} />
    </div>
  );
}
