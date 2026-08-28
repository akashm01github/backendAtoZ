const express = require("express");

const app = express();

app.use(express.json());

const bookMarks = [];


app.get('/', (req, res) => {
    res.status(200).json({
        message: "All BookMarks"
    })
})

//! CREATE  
app.post('/api/bookmark', (req, res) => {
    const {url, title, tags} = req.body;

    const newBookMark = {
        title,
        url,
        tags
    }
    

    res.status(200).json({
        message:"Bookmark Saved",
        newBookMark
    })
})





app.listen(3000, () => {
    console.log("Server is Running on PORT:3000......")
})