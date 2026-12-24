'use strict';

const download_link = document.querySelector("a");
const textarea = document.querySelector("textarea");

let filename;

const init = () => {
  document.querySelector("button").addEventListener("click", () => {
    console.log("Clicked!");
    document.querySelector("input").click();
  });

  document.querySelector("input").addEventListener("change", (e) => {
    window.showOpenFilePicker();
    // const result = e.target.files[0];

    // const reader = new FileReader();
    // reader.readAsText(result);

    // reader.addEventListener("load", () => {
    //   document.querySelector("textarea").value = reader.result;
    // })
  });

  document.querySelector("textarea").addEventListener("input", () => {
    const count = document.querySelector("textarea").value.split("\n");
    document.querySelector("textarea").rows = count.length;
  });

  document.querySelector(".link_write").addEventListener("click", () => {
    document.querySelector("dialog").showModal();
  });

  document.querySelector(".save_filename").addEventListener("click", () => {
    (document.querySelector("#input_filename").value == (undefined || null || "")) ? filename = "テキスト" : filename = document.querySelector("#input_filename").value;
    document.querySelector("dialog").close();
    download_file(filename);
  });

  document.querySelector(".cancel_button").addEventListener("click", () => {
    document.querySelector("dialog").close();
  });
}

const download_file = (filename) => {
  const file_content = new Blob([textarea.value], { type: "text/plain" });
  const file_content_url = URL.createObjectURL(file_content);

  const download_link = document.createElement("a");

  download_link.href = file_content_url;
  download_link.download = filename;
  download_link.click();

  download_link.removte();
  URL.revokeObjectURL(file_content_url);
}

init();

if ("showOpenFilePicker" in self) {
  console.log("taiou!");
}