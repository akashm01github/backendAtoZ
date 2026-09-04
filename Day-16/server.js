const express = require("express");
const { nanoid } = require("nanoid");

const app = express();

app.use(express.json());

const cors = require("cors");

app.use(cors())

const notes = [];



app.get('/api/notes', (req, res) => {
    res.status(200).json({
        message: "All Notes Fetched.",
        notes
    })
})


app.post('/api/notes', (req, res) => {

    const { title, content } = req.body;

    const isAllreadyHave = notes.find((task) => task.title === title);

    if (isAllreadyHave) {
        return res.status(201).json({
            message: "Notes Allready Added"
        })
    }


    const newTask = {
        id: nanoid(),
        title,
        content,
        isCompleted:false,
        createdAt: new Date().toISOString()
    }

    notes.push(newTask)



    res.status(201).json({
        message: "Notes Created",
        newTask
    })
})


app.patch('/api/notes/:id', (req, res) => {
    const { id } = req.params;

    const updatedData = req.body;


    const findNoteIndex = notes.findIndex((note) => note.id === id);

    if(updatedData.isCompleted !== undefined){
        updatedData.isCompleted = updatedData.isCompleted === true || updatedData.isCompleted === "true";
    }

    notes[findNoteIndex] = { ...notes[findNoteIndex], ...updatedData }

    res.status(200).json({
        message: "Note Updated"
    })

})


app.delete('/api/notes/:id', (req, res) => {

    const { id } = req.params;

    const findNoteIndex = notes.findIndex((note) => note.id === id);

    if (findNoteIndex == -1) {
        return res.status(404).json({
            message: "Note Not Found"
        })
    }

    notes.splice(findNoteIndex, 1);

    res.status(200).json({
        message: "Note Deleted"
    })
})

app.listen(3000, () => {
    console.log('Server is Running on Port 3000......');
})