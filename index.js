// const { Person } = require("./person");

// require("./modules/path");
// require("./modules/fs");
// require("./modules/http");

// const person = new Person("Nicolas Makiniks");
// console.log(person.SayMyName());

const dotenv = require("dotenv");
const connectToDataBase = require("./src/database/connect");

require("./modules/express");

dotenv.config();
connectToDataBase();
