// Adding movie titles to the DOM with sequential then() calls.
console.clear();
// console.log("Let's roll with sequential thens.");

// let fetchResult = fetch("/api/films?term=j"); // find all films staring with "J".

// console.log("fetchResult:", fetchResult);

// let jsonCallResult = fetchResult.then((resp) => resp.json());
// console.log("jsonCallResult", jsonCallResult);

// let moviesOnlyResult = jsonCallResult.then(
//   (endpointRespObjects) => endpointRespObjects.matches,
// );
// console.log("moviesOnlyResult", moviesOnlyResult);

// moviesOnlyResult.then((movies) => {
//   for (let movie of movies) {
//     let movieElem = document.createElement("p");
//     movieElem.textContent = movie.title;
//     document.body.append(movieElem);
//   }
// });

// console.log("Let's stop rolling.");

// ======================================================
// Adding movie titles to the DOM with a Promise chain.

// console.log("Let's roll with a Promise chain.");

// fetch("/api/films?term=j")
//   .then((resp) => resp.json())
//   .then((endpointObj) => endpointObj.matches)
//   .then((movies) => {
//     for (let movie of movies) {
//       let movieElem = document.createElement("p");
//       movieElem.textContent = movie.title;
//       document.body.append(movieElem);
//     }
//   });

// console.log("Let's stop rolling.");

// ======================================================
// Adding movie titles to the DOM with async/await.

// console.log("Let's roll with async/await.");

// let awaitedFetchResult = await fetch("/api/films?term=j");
// console.clear();
// console.log("awaitedFetchResult:", awaitedFetchResult);

// let awaitedJsonCallResult = await awaitedFetchResult.json();

// console.log("awaitedJsonCallResult", awaitedJsonCallResult);

// console.log("Let's stop rolling.");
