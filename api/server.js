require('dotenv').config();
require('app-module-path').addPath(__dirname);

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require('mongoose');
const cors = require('cors');
const rateLimit = require('express-rate-limit')


// Routers
const apiRouter = require('./routes/api/v1/index');
const userRouter = require('./routes/api/v1/users');
const watchlistRouter = require('./routes/api/v1/watchlist');
const passport = require('passport');

// App initialization
const app = express();

// Passport initialization
require('config/passport');

// Configure the rate limiter
const limiter = rateLimit({
    windowMs: 15*60*1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false
})

// Connect to mongoDB via Mongoose
mongoose.set('strictQuery', false);
mongoose.connect(process.env.MONGO_CONNECTION_STRING, {
    useUnifiedTopology: true,
    useNewUrlParser: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(limiter);


if(process.env.NODE_ENV === 'production'){
    app.use(cors({
        origin: "https://movie-app-signup.uc.r.appspot.com"
    }));
} else {
    app.use(cors());
}


app.use('/api/v1/', apiRouter)
app.use('/api/v1/users', userRouter);
app.use('/api/v1/watchlist', watchlistRouter);

module.exports = app;
