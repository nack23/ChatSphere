const express = require("express");

const app = express();
require("dotenv").config();
app.set("view engine", "ejs");

const http = require("http");

const server = http.createServer(app);

const { Server } = require("socket.io");

const io = new Server(server);


// SOCKET FILE

const socketConnection = require(
   "./socket/socket"
);

// RUN SOCKET

socketConnection(io);


// ROUTES & DB

let allpath = require("./routers/allpath");

let dbconnection = require("./database/db");

dbconnection();


// MIDDLEWARE

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(express.static("public"));

const cookieParser = require(
   "cookie-parser"
);

app.use(cookieParser());


// ROUTES

app.use(allpath);


// SERVER
const PORT = process.env.PORT || 3500;
server.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
