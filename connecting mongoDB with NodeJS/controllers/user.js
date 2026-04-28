const User = require("../modules/user")

async function handleGetAllUsers(req, res){
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
}

async function handleGetUserById(req, res){
    const user = await User.findById(req.params.id);
    if(!user) return res.status(404).json({ error: "user not found"})
    // const user = users.find((user) => user.id === id);
    return res.json(user);
}

async function handleUpdateUserById(req, res){
    // Edit user with id
    await User.findByIdAndUpdate(req.params.id, { lastName: "Changed"})
    return res.json({ status: "success"});
}

async function handleDeleteUserById(req, res){
    await User.findByIdAndDelete(req.params.id);
    return res.json({ status: "success"});
}

async function handleCreateUserById(req, res){

module.exports = {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
}