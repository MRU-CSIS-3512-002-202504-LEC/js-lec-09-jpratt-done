import { THEATRE_CONTAINER, TITLE } from "/js/demos/demo-01/common-elems.js";
import { theatresList } from "/js/demos/demo-01/theatre-elems.js";

// Uses event delegation.
function populateTheatres(changeEvent) {
  const changeTarget = changeEvent.target;
  if (changeTarget.tagName !== "INPUT") return;

  let prov = changeTarget.value;

  fetch(`/api/theatres/${prov}`)
    .then((resp) => resp.json())
    .then((theatreResp) => {
      TITLE.textContent = `${prov} Movie Theatres`;

      // Wipe out old theatres first before bringing in new.
      THEATRE_CONTAINER.textContent = "";
      THEATRE_CONTAINER.append(theatresList(theatreResp.matches));
    });
}

export { populateTheatres };
