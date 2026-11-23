"use strict";
/*
  Pragmatic JavaScript
  Chapter 2
  Programming Assignment

  Author: Pat M
  Date: 11/22/26
  Filename: script.js
*/


// list of tables in the restaurant
const tables = [
  { tableNumber: 1, capacity: 2, isReserved: false },

  { tableNumber: 2, capacity: 2, isReserved: false },

  { tableNumber: 3, capacity: 4, isReserved: false },

  { tableNumber: 4, capacity: 4, isReserved: false },

  { tableNumber: 5, capacity: 6, isReserved: false },

  { tableNumber: 6, capacity: 8, isReserved: false }
];

// tries to reserve a table, then runs the callback
function reserveTable(tableNumber, callback, time) {
  // find the table that matches the number
  const table = tables.find(function (t) {

    return t.tableNumber === tableNumber;

  });

  // no table with that number
  if (!table) {

    callback(`Table number ${tableNumber} does not exist.`, false);

    return;
  }

  // table is already taken
  if (table.isReserved) {

    callback(`Table number ${tableNumber} is already reserved.`, false);

    return;
  }

  // table is open so mark it reserved
  table.isReserved = true;

  setTimeout(function () {

    callback(`Table number ${tableNumber} has been successfully reserved.`, true);

  }, time);
}

// runs when the form is submitted
document
  .getElementById("reservationForm")

  .addEventListener("submit", function (e) {
    // keeps the page from reloading
    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const tableNumber = parseInt(document.getElementById("tableNumber").value);

    const message = document.getElementById("message");

    // check that both boxes are filled in
    if (name === "" || isNaN(tableNumber)) {

      message.textContent = "Please enter your name and a table number.";

      message.className = "error";

      return;
    }

    message.textContent = "Checking availability...";

    message.className = "pending";

    // try to reserve the table and show the result on the page
    reserveTable(

      tableNumber,

      function (result, success) {

        message.textContent = result;

        message.className = success ? "success" : "error";

      },

      2000
    );
  });