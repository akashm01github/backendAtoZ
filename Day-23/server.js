const express = require("express");
const { nanoid } = require("nanoid");

const app = express();

app.use(express.json());

const notes = [];

app.get("/", (req, res) => {
  res.send("Hello World");
});

//! GET REQUEST FETCHED
app.get("/api/notes", (req, res) => {
  res.status(200).json({
    message: "All Notes Fetched",
    notes,
  });
});

//! POST REQUEST

app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  const newNote = {
    id: nanoid(),
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };

  notes.push(newNote);

  res.status(200).json({
    message: "Note Created Successfully",
    newNote,
  });
});

//! UPDATE NOTE
app.patch("/api/note/:id", (req, res) => {
  const { id } = req.params;

  const { title, content } = req.body;

  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex == -1) {
    return res.status(400).json({
      message: "Note Not Found",
    });
  }

  if (
    title !== undefined &&
    (typeof title !== "string" || title.trim() == "")
  ) {
    return res.status(400).json({
      message: "Title must be an non-empty String",
    });
  }

  if (
    content !== undefined &&
    (typeof content !== "string" || content.trim() == "")
  ) {
    return res.status(400).json({
      message: "Content must be an non-empty String",
    });
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    ...(title !== undefined && { title: title.trim() }),
    ...(content !== undefined && { content: content.trim() }),
  };

  res.status(200).json({
    message: "Note Updated Successfully",
    id,
    note: notes[noteIndex],
  });
});

//! DELETE NOTE
app.delete("/api/note/:id", (req, res) => {
  const { id } = req.params;

  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex == -1) {
    return res.status(400).json({
      message: "Note Not Found",
    });
  }

  notes.splice(noteIndex, 1);

  res.status(200).json({
    message: "Note Deleted Successfully",
  });
});

app.listen(3000, () => {
  console.log(`Server is Running on PORT:3000.....`);
});
