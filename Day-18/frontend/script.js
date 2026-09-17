const closeBtn = document.querySelector(".closeBtn");
const overlay = document.querySelector(".overlay");
const addBtn = document.querySelector(".addBtn");
const notesContainer = document.querySelector(".notesContainer");
const form = document.querySelector("form");

const API_URL = `http://localhost:3000/api/notes`;

let editID = null;

closeBtn.addEventListener("click", () => {
    overlay.style.display = "none"
});

addBtn.addEventListener("click", () => {
    overlay.style.display = "flex"
})


const loadNotes = async () => {
    const res = await fetch(API_URL);
    const { notes } = await res.json();

    notesContainer.innerHTML = "";

    notes.forEach((note) => {
        const div = document.createElement("div");
        div.className = "note"
        div.dataset.id = note.id
        div.innerHTML = `
              <h3>${note.title}</h3>
                <p>${note.content}</p>
                <div class="updateCotainer">
                    <button class="deleteBtn">Delete</button>
                    <button class="editBtn">Edit</button>
                </div>
        `

        notesContainer.appendChild(div)
    });
}

loadNotes()



form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = e.target[0].value;
    const content = e.target[1].value;

    if (editID) {
        overlay.style.display = "flex";

        await fetch(`${API_URL}/${editID}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, content })
        })

        editID = null;
        overlay.style.display = "none";
        form.reset();

    }

    else {

        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, content })
        })
        form.reset();
        overlay.style.display = "none"
    }






    loadNotes()

})


notesContainer.addEventListener("click", async (e) => {
    if (e.target.classList.contains("deleteBtn")) {
        const noteDiv = e.target.closest(".note");

        const id = noteDiv.dataset.id;

        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })

        loadNotes();
    }

    if (e.target.classList.contains("editBtn")) {
        overlay.style.display = "flex";
        const noteDiv = e.target.closest(".note");

        const id = noteDiv.dataset.id;

        const title = noteDiv.querySelector("h3").textContent;
        const content = noteDiv.querySelector("p").textContent;

        form[0].value = title;
        form[1].value = content;

        editID = id
    }


})