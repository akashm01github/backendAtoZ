const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: false }));

const fs = require('fs');

const users = require('./MOCK_DATA.json')


app.get('/api/users', (req, res) => {
    return res.status(200).json({
        message: "User Data Feteched",
        users
    })
})


app.get('/users', (req, res) => {
    const html = `
    <ul>
        ${users.map((user) => {
        return `<li>${user.first_name}</li>`
    }).join("")}
    </ul>
    `

    res.send(html)
})


app.get('/api/users/:id', (req, res) => {
    const { id } = req.params;

    const user = users.find((user) => user.id == id);

    

    res.status(200).json({
        message: "User Found",
        user
    })
});



app.post('/api/users/', (req, res) => {
    const user = req.body;
    users.push({ ...user, id: users.length + 1 });
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), () => { });

    res.status(200).json({
        message: "User Created",
        user
    })
})


app.patch('/api/users/:id', (req, res) => {
    const { id } = req.params;

    const userEditData = req.body

    const userIndex = users.findIndex((user) => user.id == id);

    users[userIndex] = { ...users[userIndex], ...userEditData }

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), () => { });

    res.status(200).json({
        message: "User Updated"
    })

})


app.delete('/api/users/:id', (req, res) => {
    const { id } = req.params;

    const userIndex = users.findIndex((user) => user.id == id);

    if (userIndex == -1) {
        return res.status(200).json({
            message: "User Not Found"
        })
    }

    users.splice(userIndex, 1);

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), () => { });

    res.status(200).json({
        message: "User Updated"
    })
})

app.listen(3000, () => {
    console.log("Server is Running on PORT:3000.......")
})

