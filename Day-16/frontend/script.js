const API_URL = `http://localhost:3000/api/notes`


const form = document.getElementById("noteForm");

const notesList = document.getElementById("notesList");

const statusE1 = document.getElementById("status");


async function loadNotes() {
    statusE1.textContent = "Loading....."

    try {
        const res = await fetch(API_URL)
        const {notes} = await res.json();

        renderNotes(notes);

        statusE1.textContent = ""


    } catch (error) {
        statusE1.textContent = `${error}`
    }
}


loadNotes()

const renderNotes = (notes) => {

    notesList.innerHTML = "";

    if (notes.length == 0) {
        notesList.innerHTML = `<p>Do not Have Any Notes</p>`;
        return
    }

    notes.forEach((note) => {
        const div = document.createElement("div");
        div.className = "note";
        div.innerHTML = `
      <button class="delete-btn" data-id="${note.id}">Delete</button>
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <small>${new Date(note.createdAt).toLocaleString()}</small>
    `;
        notesList.appendChild(div);
    });
}


form.addEventListener("submit",async(e)=>{
    e.preventDefault();

    const title = e.target[0].value;
    const content = e.target[1].value;

    try {

        const res = await fetch(API_URL, {
            method: "POST",
            headers:{"Content-Type": "application/json"},
            body:JSON.stringify({title,content})
        })

        loadNotes()

    } catch (error) {
        alert(`${error}`)
    }


})


notesList.addEventListener("click",async(e)=>{
    if(e.target.classList.contains("delete-btn")){
        const id = e.target.dataset.id

        try {
            await fetch(`${API_URL}/${id}`, {method: "DELETE"})
        } catch (error) {
            throw error
        }
    }

    loadNotes();
})

