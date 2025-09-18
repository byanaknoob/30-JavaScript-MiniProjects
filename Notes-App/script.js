// JavaScript code goes here
const notesContainer = document.querySelector(".notes-container");
const addNoteButton = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");

function showNotes() {
  notesContainer.innerHTML = localStorage.getItem("notes");
}

showNotes();

function updateLocalStorage() {
  localStorage.setItem("notes", notesContainer.innerHTML);
}

addNoteButton.addEventListener("click", () => {
  let inputBox = document.createElement("p");
  let img = document.createElement("img");
  inputBox.className = "input-box";
  inputBox.setAttribute("contenteditable", "true");
  img.src = "images/delete.png";
  inputBox.appendChild(img);
  notesContainer.appendChild(inputBox);
  updateLocalStorage();
});

notesContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.remove();
    updateLocalStorage();
  }
  if (e.target.tagName === "P") {
    notes = document.querySelectorAll(".input-box");
    notes.forEach((note) => {
      note.onkeyup = () => {
        updateLocalStorage();
      };
    });
  }
});
