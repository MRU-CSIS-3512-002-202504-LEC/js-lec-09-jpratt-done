import { PROVINCE_CONTAINER } from "/js/demos/demo-01/common-elems.js";
import { populateTheatres } from "/js/demos/demo-01/event-handlers.js";

// You want to use change, not click, with radio buttons.
// If you don't, you won't handle cases where the user clicks on
// the label, or uses the keyboard!
PROVINCE_CONTAINER.addEventListener("change", populateTheatres);
