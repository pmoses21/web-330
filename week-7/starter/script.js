"use strict";

const chefs = [
  { name: "Chef A", specialty: "Italian cuisine", location: "New York" },
  { name: "Chef B", specialty: "French cuisine", location: "Paris" },
  { name: "Chef C", specialty: "Japanese cuisine", location: "Tokyo" }
];

///ISSUE: all chefs share this one variable, so it could get overwritten
let currentChef = null;

function retrieveChef(index, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(chefs[index]), delay);
  });
}

// ISSUE: relies on currentChef still being the right chef when it runs
function displayChef(elementNumber) {
  const el = document.getElementById(`chef${elementNumber}`);
  el.innerHTML = `<h2>${currentChef.name}</h2>
                  <p>Specialty: ${currentChef.specialty}</p>
                  <p>Location: ${currentChef.location}</p>`;
}

async function loadChefs() {
  const delays = [600, 900, 1200];
  // ISSUE: chefs now load one at a time instead of all at once
  for (let i = 0; i < chefs.length; i++) {
    try {
      currentChef = await retrieveChef(i, delays[i]);
      displayChef(i + 1);
    } catch (error) {
      console.error(`Could not retrieve chef ${i + 1}:`, error);
    }
  }
}

loadChefs();