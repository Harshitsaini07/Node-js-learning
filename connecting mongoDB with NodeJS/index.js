const express = require("express");
const { connectMongoDb } = require('./connection')

const { logReqRes } = require('./middlewares');
const userRouter = require("./routes/user")


const mongoose = require("mongoose");
const users = require("./MOCK_DATA.json");
const fs = require("fs");
const app = express();
const PORT = 8000;

//Connection ->
connectMongoDb("");

mongoose
    .connect('mongodb://localhost:27017/mydatabase')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log("Mongo Error", err));



const User = mongoose.model("user", userSchema);

//Middleware - Plugin ->
app.use(express.urlencoded({ extended: false}));

app.use(logReqRes("log.txt"));

// Routers->
app.use("/user", userRouter);

app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));