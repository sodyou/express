require('dotenv').config();
const express = require('express')
const app = express()
const path = require('path')
const cors = require('cors')
const corsOptions = require('./config/corsOptions');
const {logger} = require ('./middleware/logEvents')
const errorHandler = require ('./middleware/errorHandler')
const verifyJWT = require('./middleware/verifyJWT')
const cookieParser = require('cookie-parser')
const credentials = require('./middleware/credentials')
const mysql = require('mysql2')
/* const mongoose = require('mongoose')
const connectDB = require('./config/dbConn') */
/* const { el } = require('date-fns/locale') */

//MySQL connection configuration
const db = mysql.createConnection({
  host: 'localhost',     // your MySQL host
  user: 'root',          // your MySQL user
  /* password: 'password', */  // your MySQL password
  database: 'mvdb1'    // your database name
});
 const PORT = process.env.PORT || 3700;

//coonect to mongoDb
/* connectDB() */

 // custom middleware  logger
 app.use(logger)
app.use(credentials)

// cross origin resourse sharing
/* const whitelist = ['https://www.yoursite.com', 'http://127.0.0.1:5500','http://localhost:3700']
const corsOpton = {
    origin: (origin, callback) => {
        if (whitelist.indexOf(origin) !== -1 || !origin) {
            callback(null, true)

        }else {
            callback(new Error('Not allowed by CORS'))
        }
    },
    optionsSuccessStatus: 200
} */
 app.use(cors(corsOptions))
/*  app.use((req,res,next) => {
    logEvent(`${req.method}\t${req.headers.origin}\t${req.url}`, 'reqLog.txt')
    console.log(`${req.method} ${req.path}`)
    next()
 })
 */
 //built-in middleware to handle urlencoded data
 // in other word form data
 //'content-type: application/x-www-form-urlenconded'

 app.use(express.urlencoded({ extended: false}))

 //built-in middlewatre for json
 app.use(express.json())

 //middleware for cookies
app.use(cookieParser())

 // serve static files
  app.use('/',express.static(path.join(__dirname, '/public')))
  app.use('/subdir', express.static(path.join(__dirname, '/public')))
  app.use('/subdir', express.static(path.join(__dirname, '/public')))

  //routes
 app.use('/', require('./Router/root'))
 app.use('/register', require('./Router/register'))
 app.use('/auth', require('./Router/auth'))
 app.use('/refresh', require('./Router/refresh'))
 app.use('/logout', require('./Router/logout'))
app.use('/subdir', require('./Router/subdir'))

app.use(verifyJWT)
app.use('/employee', require('./Router/api/employee'))

/* app.get('/(.html)?', (req,res) => {
    res.sendFile('./views/index.html',{root:__dirname}) 
    res.sendFile(path.join(__dirname,'views', 'index.html'))
})

app.get('/new-page(.html)?', (req,res) => {
  /*   res.sendFile('./views/index.html',{root:__dirname}) 
    res.sendFile(path.join(__dirname,'views', 'new-page.html'))
})
app.get('/old-page(.html)?', (req,res) => {
    res.sendFile('./views/index.html',{root:__dirname}) 
    res.redirect(path.join(301, '/new-page.html')) //302 by default
}) */

//Route handlers

app.get('/hello(.html)?', (req,res,next) => {
    console.log('attempted to load hello.html')
    next()
}, (req,res) => {
   res.send('hello world') 
})

// chaining route handlers 

const one = (req,res,next) => {
    console.log('one')
    next()
}

const two = (req,res,next) => {
    console.log('two')
    next()
}
const three = (req,res) => {
    console.log('three')
    res.send('finished')
}

app.get('/chain(.html)?', [one,two,three])

app.all('*', (req, res) => {
    res.status(404);
    if (req.accepts('html')) {
        res.sendFile(path.join(__dirname, 'views', '404.html'));
    } else if (req.accepts('json')) {
        res.json({ "error": "404 Not Found" });
    } else {
        res.type('txt').send("404 Not Found");
    }
});

/* app.get('/*', (req,res) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'))
}) */

app.use(errorHandler)
/* app.use(function (err,req, res,next) {
    console.error(err.stack);
    res.status(500).send(err.message)
    
}) */

    //mongo db

   /*  mongoose.connection.once('open', () => {
        console.log('connected to mongoDb')
    } ) */

     // Connect to the MySQL database
db.connect((err) => {
    if (err) {
      console.error('Error connecting to MySQL: ', err);
      return;
    }
    console.log('Connected to MySQL database');
  });

app.listen(PORT, () =>{
    console.log(`server runing on port ${PORT}`)
 })


// Add listener for the 'log' event
/*  */
// Emit event after 2 seconds
/* setTimeout(() => {
    // Emit event
   
}, 2000);
 */