const express = require("express");

const app = express();

app.use(express.json());

const notes = [];

app.get("/api/notes", (req, res) => {
  res.status(200).json({
    message: "Notes Fetched",
    notes,
  });
});

app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  const newNote = {
    title,
    content,
    id: notes.length + 1,
  };

  notes.push(newNote);

  res.status(200).json({
    message: "Note Created",
    newNote,
  });
});

app.patch("/api/notes/:id", (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  const noteIndex = notes.findIndex((n) => n.id == id);

  notes[noteIndex] = { ...notes[noteIndex], ...updatedData };

  res.status(200).json({
    message: "Note Updated",
    note: notes[noteIndex],
  });
});

app.delete("/api/notes/:id", (req, res) => {
  const { id } = req.params;

  const noteIndex = notes.findIndex((n) => n.id == id);

  if (noteIndex == -1) {
    return res.status(200).json({
      message: "Note Not Found",
    });
  }

  notes.splice(noteIndex, 1);

  res.status(200).json({
    message: "Note Deleted",
  });
});

app.listen(3000, () => {
  console.log("Server is Running on PORT:3000......");
});
