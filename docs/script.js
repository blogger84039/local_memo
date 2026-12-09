'use strict';

document.querySelector("button").addEventListener("click", () => {
  console.log("Clicked!");
  document.querySelector("input").click();
});

document.querySelector("input").addEventListener("change", (e) => {
  const result = e.target.files[0];

  const reader = new FileReader();
  reader.readAsText(result);

  reader.addEventListener("load", () => {
    document.querySelector("textarea").textContent = reader.result;
  })
});
