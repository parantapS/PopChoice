import express from 'express';
import session from "express-session";
import path from 'path';
import { fileURLToPath } from 'url';
import questionRoutes from "./routes/question.routes.js";
import resultRoutes from "./routes/result.routes.js";
import dotenv from 'dotenv';
dotenv.config();


// create an instance of express
const app = express();
const PORT = process.env.PORT || 3000;

// Set __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// middleware to serve static files
app.use(express.static(path.join(__dirname, 'public')));

// middleware to parse JSON bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// set the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));

// store sessions. must be above routes.
// If session is below routes → req.session is undefined.
app.use(
  session({
    name: "popchoice.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 30 // 30 minute
    }
  })
);

// define routes
app.use("/", questionRoutes);
app.use("/result", resultRoutes);


// start the server
app.listen( PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

