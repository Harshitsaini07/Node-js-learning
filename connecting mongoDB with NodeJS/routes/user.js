const express = require("express");
const { handleGetAllUsers, handleGetUserById, handleUpdateUserById, handleDeleteUserById } = require("../controllers/user")
const router = express.Router();

// Routers ->
// router.get("/users", (req, res) =>{
//     const html = `<ul>
//         ${users.map((user) => `<li>${users.first_name}</li>`).join("")}
//     </ul>`
//     res.send(html);
// })

//REST API ->

router.get('/', handleGetAllUsers)

// Dynamic Declaration ->
router
.route('/:id')
.get( handleGetUserById )
.patch( handleUpdateUserById )
.delete(handleDeleteUserById);

// moodification requires

router.post("/", (req, res) =>{
    //TODO: Create new user
    const body = req.body;
    // console.log("Body", body);
    users.push({...body, id: users.length +1});
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data)=> {
    return res.json({ status: "Success", id: user.lengt});
    });
});

module.export = router;