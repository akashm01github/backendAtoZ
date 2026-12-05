const express = require("express");
const { nanoid } = require("nanoid");

const app = express();

app.use(express.json());

const notes = [];

app.get("/api/notes", (req, res) => {
  res.status(200).json({
    message: "All Notes Fetched",
    notes,
  });
});

app.get("/api/notes/:id", (req, res) => {
  const { id } = req.params;

  const notesIndex = notes.findIndex((note) => note.id == id);

  if (notesIndex == -1) {
    return res.status(200).json({
      message: "Note Not Found",
    });
  }

  res.status(200).json({
    message: "All Notes Fetched",
    note: notes[notesIndex],
  });
});

app.post("/api/notes/", (req, res) => {
  const { title, content } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(201).json({
      message: "A non empty Title Required",
    });
  }

  if (typeof content !== "string" || !content.trim()) {
    return res.status(201).json({
      message: "A non empty Content Required",
    });
  }

  const note = {
    id: nanoid(),
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };

  notes.push(note);

  res.status(201).json({
    message: " Note is Created",
    note,
  });
});

app.patch("/api/notes/:id", (req, res) => {
  const { id } = req.params;

  const notesIndex = notes.findIndex((note) => note.id == id);

  const { title, content } = req.body;

  if (notesIndex == -1) {
    return res.status(201).json({
      message: " Note Not Found",
    });
  }

  notes[notesIndex] = {
    ...notes[notesIndex],
    ...(title !== undefined && { title }),
    ...(content !== undefined && { content }),
  };

  res.status(201).json({
    message: "Note Updated",
    note: notes[notesIndex],
  });
});

app.delete("/api/notes/:id", (req, res) => {
  const { id } = req.params;

  const notesIndex = notes.findIndex((note) => note.id == id);

  if (notesIndex == -1) {
    return res.status(201).json({
      message: " Note Not Found",
    });
  }

  notes.splice(notesIndex, 1);

  res.status(201).json({
    message: "Note Deleted",
  });
});

app.listen(3000, () => {
  console.log("Server is Running on port: 3000");
});
