const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();
const PORT = 8000;

//Middleware - Plugin ->
app.use(express.urlencoded({ extended: false}));

// Routers ->
app.get("/users", (req, res) =>{
    const html = `<ul>
        ${users.map((user) => `<li>${users.first_name}</li>`).join("")}
    </ul>`
    res.send(html);
})

//REST API ->

app.get('/api/users', (req, res) => {
    return res.json(users);
})

// Dynamic Declaration ->

app
.route('/api/users/:id')
.get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
})
.patch((req, res) => {
        // Edit user with id
        return res.json({ status: "pending" });
})
.delete((req, res) => {
        // delete user with id
        return res.json({ status: "pending" });
});




app.post("/api/users", (req, res) =>{
    //TODO: Create new user
    const body = req.body;
    // console.log("Body", body);
    users.push({...body, id: users.length +1});
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data)=> {
    return res.json({ status: "Success", id: user.lengt});
    });
});



app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));