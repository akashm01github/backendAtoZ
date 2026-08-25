const express = require("express");
const { nanoid } = require("nanoid");

const app = express();


app.use(express.json());



const contacts = [];



//! ROUTES

//! GET REQUEST 

app.get('/api/contacts', (req, res) => {

    const { name} = req.query;

    const page = Number(req.query.page);
    const limit = Number(req.query.limit);



    let filterContacts = contacts;


    if (name) {
        filterContacts = contacts.filter((contact) => contact.name.toLowerCase().includes(name.toLowerCase()));
        return res.status(200).json({
            message: "Filter Contacts",
            filterContacts
        })
    }


    const skip = (page - 1) * limit;


    const paginatedContacts = contacts.slice(skip, skip + limit);

    if (page || limit) {
        return res.status(200).json({
            message: "Paginated Contacts",
            paginatedContacts
        })
    }




    res.status(200).json({
        message: "Total Contacts",
        totalNumber: contacts.length,
        contacts
    })
})



//! POST REQUEST 
app.post('/api/contacts', (req, res) => {
    const { name, phone, email, address } = req.body;

    if (name == "" || email == "" || phone == "") {
        return res.status(200).json({
            message: "Please Enter the Details"
        })
    }

    const newContact = {
        id: nanoid(),
        name,
        phone,
        email,
        address
    }

    contacts.push(newContact);


    res.status(200).json({
        message: "Contact Created",
        newContact
    })


})


//! UPDATE
app.patch('/api/contacts/:id', (req, res) => {
    const { id } = req.params;

    const updatedData = req.body;

    const contactIndex = contacts.findIndex((contact) => contact.id === id);

    contacts[contactIndex] = {
        ...contacts[contactIndex], ...updatedData, address: {
            ...contacts[contactIndex].address, ...updatedData.address
        }
    }


    res.status(200).json({
        message: "Contact Updated"
    })
})


//! DELETE 

app.delete('/api/contacts/:id', (req, res) => {
    const { id } = req.params;


    const contactIndex = contacts.findIndex((contact) => contact.id === id);

    if (contactIndex == -1) {
        return res.status(200).json({
            message: "Contact Not Found"
        })
    }

    contacts.splice(contactIndex, 1);

    res.status(200).json({
        message: "Contact Deleted"
    })
})





app.listen(3000, () => {
    console.log('Server is Running on PORT:3000.......');
})