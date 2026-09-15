const form = document.querySelector("form")


const taskContainer = document.querySelector(".taskContainer");

const API_URL = `http://localhost:3000/api/notes`


let editId = null;

// LOAD NOTES

async function loadNotes() {
    const res = await fetch(API_URL);

    const data = await res.json();

    taskContainer.innerHTML = "";

    data.notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";
        div.dataset.id = note.id

        div.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
             <button class="deleteBtn">Delete</button>
             <button class="editBtn">Edit</button>
        `;
        taskContainer.appendChild(div);
    });
}

loadNotes()


//! CREATE

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = e.target[0].value;

    const content = e.target[1].value;


    if (editId) {
        await fetch(`${API_URL}/${editId}`,{
            method:"PATCH",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({title,content})
        })
        editId = null;
        
    }
    else {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content })
        })
    }

    loadNotes()
})



//! DELETE  + EDIT

taskContainer.addEventListener("click", async (e) => {

    //! DELETE 
    if (e.target.classList.contains("deleteBtn")) {
        const noteDiv = e.target.closest(".note")

        const id = noteDiv.dataset.id;

        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })

        loadNotes()
    }

    //! EDIT 
    if(e.target.classList.contains("editBtn")){
        const noteDiv = e.target.closest(".note");
        const id = noteDiv.dataset.id;
        
        const title = noteDiv.querySelector("h3").textContent;
        const content = noteDiv.querySelector("p").textContent;


        form[0].value = title;
        form[1].value = content;

        editId = id;

    }
})