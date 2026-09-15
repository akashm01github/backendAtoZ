const express = require("express");
const { nanoid } = require("nanoid");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());



const notes = [];


app.get('/api/notes', (req, res) => {

    const {date} = req.query;

    let result = notes;

    if(date){
        result = notes.filter((note)=>note.createdAt.startsWith(date))
    }

    res.status(200).json({
        message: "Notes Fetched",
        notes:result
    })
})


app.post('/api/notes', (req, res) => {

    const { title, content } = req.body;


    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required"
        })
    }


    const newNote = {
        id: nanoid(),
        title,
        content,
        isCompleted: false,
        createdAt: new Date().toISOString()
    }

    notes.push(newNote)

    res.status(201).json({
        message: "New Notes Created",
        newNote
    })
});



app.patch('/api/notes/:id', (req, res) => {
    const { id } = req.params;

    const updatedData = req.body;

    const noteIndex = notes.findIndex((note) => note.id === id);


    if (updatedData.isCompleted !== undefined) {
        updatedData.isCompleted = updatedData.isCompleted === true || updatedData.isCompleted === "true"
    }


    notes[noteIndex] = { ...notes[noteIndex], ...updatedData }

    res.status(200).json({
        message: "Note Updated",
        note: notes[noteIndex]
    })


});



app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;


    const noteIndex = notes.findIndex((note) => note.id === id);

    if (noteIndex == -1) {

        return res.status(404).json({
            message: "Note Note Found"
        })
    }


    notes.splice(noteIndex, 1);

    res.status(200).json({
        message: "Note Deleted",
        noteIndex
    })


});

app.listen(3000, () => {
    console.log('Server is Running On PORT:3000.....');
})