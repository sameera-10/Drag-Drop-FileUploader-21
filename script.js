const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const browseBtn = document.getElementById("browse-btn");
const preview = document.getElementById("preview");
const actions = document.getElementById("actions");
const viewBtn = document.getElementById("view-btn");

let currentFile = null;

// Trigger file input when button clicked
browseBtn.addEventListener("click", () => fileInput.click());

// Handle manual file selection
fileInput.addEventListener("change", () => {
  if (fileInput.files.length) {
    currentFile = fileInput.files[0];
    updatePreview(currentFile);
    actions.style.display = "block";
  }
});

// Drag & Drop functionality
dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.style.background = "#e0e0ff";
});

dropZone.addEventListener("dragleave", () => {
  dropZone.style.background = "#f9f9f9";
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.style.background = "#f9f9f9";
  if (e.dataTransfer.files.length) {
    currentFile = e.dataTransfer.files[0];
    fileInput.files = e.dataTransfer.files;
    updatePreview(currentFile);
    actions.style.display = "block";
  }
});

// Preview function
function updatePreview(file) {
  preview.innerHTML = ""; // Clear previous preview
  const fileType = file.type;

  if (fileType.startsWith("image/")) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    preview.appendChild(img);
  } else if (fileType === "application/pdf") {
    const iframe = document.createElement("iframe");
    iframe.src = URL.createObjectURL(file);
    preview.appendChild(iframe);
  } else if (fileType.startsWith("text/")) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const pre = document.createElement("pre");
      pre.textContent = e.target.result;
      preview.appendChild(pre);
    };
    reader.readAsText(file);
  } else {
    const p = document.createElement("p");
    p.textContent = `Selected file: ${file.name}`;
    preview.appendChild(p);
  }
}

// View file in a new tab (without download)
viewBtn.addEventListener("click", () => {
  if (currentFile) {
    const fileURL = URL.createObjectURL(currentFile);
    window.open(fileURL, "_blank");
  }
});