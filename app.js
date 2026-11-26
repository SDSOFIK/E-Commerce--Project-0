const exprcess = require('express');
const app = new exprcess();
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const mongosanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const path = require('path');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

let URL = process.env.DATABASE_URL;
let options = {
    user: process.env.DATABASE_USER,
    pass: process.env.DATABASE_PASSWORD,
    autoIndex: true,
    serverSelectionTimeoutMS: 5000,
};
mongoose.connect(URL, options).then(() => {
    console.log("Database connected successfully");
}).catch((err) => {
    console.log("Database connection failed", err);
});

mongoose.set('strictQuery', false);