"use strict";
/*
   JavaScript 7th Edition
   Chapter 11
   Chapter Case

   Author: Pat M
   Date:  11/28/26

   Filename: js11_txt.js
*/

window.addEventListener("load", init);

function init() {
   // Page Objects
   let stories = document.getElementById("stories");
   let news = document.getElementById("news");
   let sInput = document.getElementById("sInput");
   let sButton = document.getElementById("sButton");
   let suggestBox = document.getElementById("suggestBox");

   // Create a request object
   const xhr = new XMLHttpRequest();

   // Handle the changing request state
   xhr.onreadystatechange = function() {
      if (xhr.readyState === 4) {
         if (xhr.status >= 200 && xhr.status < 300) {
            // Manage the response
            stories.innerHTML = xhr.responseText;
         } else {
            console.log("Request failed: " + xhr.statusText);
         }
      }
   };

   // Open the request and send it
   xhr.open("get", "commentary.html");
   xhr.send(null);

   // Retrieve archived articles from the web server
   sButton.onclick = () => {
      fetch("commentary.html")
      .then(response => {
         if (response.ok) {
            return response.text();
         } else {
            return "Unable to retrieve commentary";
         }
      })
      .then(comText => stories.innerHTML = comText)
      .catch(() => stories.innerHTML = "Network Failure");
   };

   // Fetch current headlines from the web server
  fetch("headlines.xml")
  .then(response => response.text())
  .then(str => new DOMParser().parseFromString(str, "text/xml"))
}