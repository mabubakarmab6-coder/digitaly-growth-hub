import { MAP_URL } from "./constants";
import { ExternalButton } from "./parts";

/** The footer's first line: where we are, and a link to the map. */
export function FooterLocation() {
  return (
    <div className="foot">
      <h2 className="h2">Right here in Jaipur</h2>
      <p>Want to meet? Drop us a message, and we’ll fix a time that suits you.</p>
      <ExternalButton href={MAP_URL} yellow>
        Find us on the map
      </ExternalButton>
    </div>
  );
}
