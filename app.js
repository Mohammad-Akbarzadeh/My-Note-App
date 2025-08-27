const btnEl = document.getElementById("btn");
const notesContainerEl = document.getElementById("notesContainer");
let noteCounter = 0;

window.addEventListener("DOMContentLoaded", () => {
  const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
  savedNotes.forEach((note) => {
    noteCounter++;
    createNote(noteCounter, note.text);
  });
});

// functne save
// bakhsh mohem
function saveNotes() {
  const notes = [];
  document.querySelectorAll(".notes").forEach((note) => {
    const id = note.id;
    const text = note.querySelector(".txt-input").value;
    notes.push({ id, text });
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}
 function CreateNote(id , text="") {
  
 }

btnEl.addEventListener("click", () => {
  noteCounter += 1;
  let divEl = document.createElement("div");
  divEl.classList = "notes";
  divEl.id = `note-${noteCounter}`;


  let inputEl = document.createElement("input");
  inputEl.classList = "txt-input";
  inputEl.readOnly = true;
  inputEl.id = `inputnote-${noteCounter}`;


  let imgEdite = document.createElement("img");
  imgEdite.src = "./Images/edit_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg";
  imgEdite.classList = "edit";
  imgEdite.id = `edit-${noteCounter}`;

  
  let imgDelete = document.createElement("img");
  imgDelete.src = "./Images/delete_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg";
  imgDelete.classList = "delete";
  imgDelete.id = `delete-${noteCounter}`;

  divEl.appendChild(inputEl);
  divEl.appendChild(imgEdite);
  divEl.appendChild(imgDelete);

  notesContainerEl.appendChild(divEl);
});

notesContainerEl.addEventListener("click", (e) => {
  if (e.target.id.startsWith("delete-")) {
    const noteId = e.target.id.replace("delete-", "note-");
    const note = document.getElementById(noteId);
    if (note) note.remove();
  }
  saveNotes();

  if (e.target.id.startsWith("edit-")) {
    const noteID = e.target.id.replace("edit-", "note-");
    const note = document.getElementById(noteID);
    const input = note.querySelector(".txt-input");
    const editeBtn = e.target;
    if (input.readOnly) {
      input.readOnly = false;
      input.focus();
      editeBtn.src = "./Images/save_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg";
    } else {
      input.readOnly = true;
      editeBtn.src = "./Images/edit_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg";
    }
  }
  saveNotes();
});
