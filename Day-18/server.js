const express = require("express");
const { nanoid } = require("nanoid");
const cors = require('cors')

const app = express();

app.use(express.json());
app.use(cors());


const notes = [];

app.get('/api/notes', (req, res) => {

    res.status(200).json({
        message: "Notes Fetched",
        notes
    });
});


app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;


    if (!title || !content) {
        return res.status(204).json({
            message: "Please Fill up the Content"
        })
    }

    const existingNote = notes.find((note) => note.title === title)

    if (existingNote) {
        return res.status(200).json({
            message: "Note Already Present"
        })
    }

    const newNote = {
        id: nanoid(),
        title,
        content
    }


    notes.push(newNote);

    res.status(201).json({
        message: "Note Created",
        note: newNote
    })
})


app.patch('/api/notes/:id', (req, res) => {
    const { id } = req.params;

    const updatedData = req.body;

    const noteIndex = notes.findIndex((note) => note.id === id);

    notes[noteIndex] = { ...notes[noteIndex], ...updatedData };


    res.status(200).json({
        message: "Notes Updated",
        note: notes[noteIndex]
    })

})


app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;

    const noteIndex = notes.findIndex((note) => note.id === id);

    if (noteIndex == -1) {
        return res.status(404).json({
            message: "Note Not Found",
        })
    }

    notes.splice(noteIndex, 1);

    res.status(200).json({
        message: "Notes Deleted"
    })
})

app.listen(3000, () => {
    console.log('Server is Running on PORT:3000');
})