/*
  Pragmatic JavaScript
  Chapter 3
  Programming Assignment

  Author: Pat M
  Date: 12/6/26
  Filename: script.js
*/

"use strict";
// list of chefs
let chefs = [
  {
    name: "Marco Rossi",
    specialty: "Handmade pasta",
    weakness: "Desserts",
    restaurantLocation: "Phoenix, AZ"
  },
  {
    name: "Elena Garcia",
    specialty: "Street tacos",
    weakness: "Seafood",
    restaurantLocation: "El Paso, TX"
  },
  {
    name: "Kenji Sato",
    specialty: "Sushi",
    weakness: "Barbecue",
    restaurantLocation: "Las Cruces, NM"
  }
];

// gets the first chef after 2 seconds
function retrieveChef1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // about a 1 in 5 chance of failing so the error message can be tested
      if (Math.random() < 0.2) {
        reject("Unable to retrieve data for Chef 1.");
      } else {
        resolve(chefs[0]);
      }
    }, 2000);
  });
}

// gets the second chef after 3 seconds
function retrieveChef2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject("Unable to retrieve data for Chef 2.");
      } else {
        resolve(chefs[1]);
      }
    }, 3000);
  });
}

// gets the third chef after 4 seconds
function retrieveChef3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject("Unable to retrieve data for Chef 3.");
      } else {
        resolve(chefs[2]);
      }
    }, 4000);
  });
}

// wait for all three chefs, then update each section
Promise.allSettled([retrieveChef1(), retrieveChef2(), retrieveChef3()]).then((results) => {
  results.forEach((result, index) => {
    let section = document.getElementById(`chef${index + 1}`);

    if (result.status === "fulfilled") {
      let chef = result.value;
      section.innerHTML = `
        <h2>${chef.name}</h2>
        <p><strong>Specialty:</strong> ${chef.specialty}</p>
        <p><strong>Weakness:</strong> ${chef.weakness}</p>
        <p><strong>Location:</strong> ${chef.restaurantLocation}</p>`;
    } else {
      section.innerHTML = `<p class="chef-error">${result.reason}</p>`;
    }
  });
});