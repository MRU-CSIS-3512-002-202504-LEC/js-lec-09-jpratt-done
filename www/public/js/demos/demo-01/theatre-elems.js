// Create a list of theatres in the THEATRE_CONTAINER.
// A theatre will have a name and id property.
// Display the name and add the id as a data attribute.
function theatresList(theatres) {
  // Populate with contents of theatres array.
  let ulElem = document.createElement("ul");

  for (let theatre of theatres) {
    let liElem = theatreElem(theatre);
    ulElem.append(liElem);
  }

  return ulElem;
}

function theatreElem(theatre) {
  let elem = document.createElement("li");
  elem.textContent = theatre.theatre_name;
  elem.dataset.id = theatre.id;
  return elem;
}

export { theatresList };
