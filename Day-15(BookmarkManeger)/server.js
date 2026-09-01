const express = require("express");
const { nanoid } = require("nanoid");

const app = express();

app.use(express.json());

const bookMarks = [];


app.get('/', (req, res) => {

    const { tag } = req.query;

    let result = bookMarks;

    if (tag) {
        result = bookMarks.filter((bookMark) => bookMark.tags.includes(tag));
    }


    res.status(200).json({
        message: tag ? "Fetched BookMark with Tag" : "Fetched All BookMarks",
        totalCount: bookMarks.length,
        bookMarks: result
    })
})

//! CREATE  
app.post('/api/bookmark', (req, res) => {
    const { url, title, tags } = req.body;


    const isAlreadyPresent = bookMarks.some((bookMark) => bookMark.title === title);


    if (isAlreadyPresent) {
        return res.status(200).json({
            message: "Bookmark Already Exists"
        })
    }


    const newBookMark = {
        id: nanoid(),
        title,
        url,
        tags
    }

    bookMarks.push(newBookMark);



    res.status(200).json({
        message: "Bookmark Saved",
        newBookMark
    })
})


//! UPDATE

app.patch('/api/bookmark/:id', (req, res) => {
    const { id } = req.params;

    const updatedData = req.body;

    const findBookMarkIndex = bookMarks.findIndex((bookMark) => bookMark.id === id);

    if (findBookMarkIndex == -1) {
        return res.status(200).json({
            message: "BookMark Not Found"
        })
    }


    bookMarks[findBookMarkIndex] = {
        ...bookMarks[findBookMarkIndex], ...updatedData,
    }

    res.status(200).json({
        message: "BookMark Updated",
        findBookMarkIndex
    })
})



//! DELETE 
app.delete('/api/bookmark/:id', (req, res) => {
    const { id } = req.params;


    const findBookMarkIndex = bookMarks.findIndex((bookMark) => bookMark.id === id);

    if (findBookMarkIndex == -1) {
        return res.status(200).json({
            message: "BookMark Not Found"
        })
    }

    bookMarks.splice(findBookMarkIndex, 1);


    res.status(200).json({
        message: "BookMark Deleted"
    })
})


app.listen(3000, () => {
    console.log("Server is Running on PORT:3000......")
})