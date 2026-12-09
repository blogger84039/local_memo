'use strict';

document.querySelector("button").addEventListener("click", () => {
  console.log("Clicked!");
  document.querySelector("input").click();
});
