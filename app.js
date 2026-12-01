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
const routes = require('./src/routes/api');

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


//middLeware
app.use(exprcess.json());
app.use(cors());
app.use(cookieParser());
app.use(helmet.contentSecurityPolicy({
    useDefaults: true,
    directives: {
        "img-src": ["'self'", "https://res.cloudinary.com"],
    },
}));
app.use(mongosanitize());
app.use(hpp());
app.use(exprcess.json({limit: '100MB'}));
app.use(exprcess.urlencoded({limit: '100MB'}));
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, max: 100}); 
    app.use(limiter);

    app.use('/api/v01', routes);

    app.use("/api/v01/get-file", exprcess.static("uploads"));


// Serve static files for the super-admin frontend
    // app.use(
    //     "/super-admin",
    //     exprcess.static(path.join(__dirname, "client", "super-admin", "dist"),{
    //         index: false,
    //     })
    // );
    // app.get("/super-admin/*", (req, res) => {
    //     res.sendFile(path.join(__dirname, "client", "super-admin", "dist", "index.html"));
    // });

    // app.use(exprcess.static(path.join(__dirname, "client", "ecommerce", "dist")));
    // app.get("*", (req, res) => {
    //     res.sendFile(path.join(__dirname, "client", "ecommerce", "dist", "index.html"));
    // });

    module.exports = app;