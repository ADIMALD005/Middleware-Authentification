import express from "express";
import jwt from "jsonwebtoken";
import authMiddleWare from "./middleware.js"

const app = express();

app.use(express.json());

const notes = [] // This is bad --- Eventually we'll learn about databases (mongoDb, postgres, mysql)

// Authentification

// sign-up
const users = [];

app.post("/signup", (req, res) => {
   const username = req.body.username;
   const password = req.body.password;
   const userExist = users.find(user => user.username === username);
   if(userExist){
     return res.status(403).json({
        message:"User with this username already exists"
     });
   }
   users.push({
     username: username,
     password: password,
   });
   res.json({
     message: "you have signed up"
   })
})

// Sign-in

app.post("/signin", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = users.find(user => user.username === username && user.password === password);

    if(!userExists) {
        res.status(403).json({
            message: "Incorrect credentials"
        });
        return;
    }

    // json web tokens
    const token = jwt.sign({
        username: username
    }, "adimald123")
    
    res.json({
        token: token
    })
})

// POST- Create a note --AUTHENTICATED ENDPOINT
app.post("/notes", authMiddleWare, (req, res) => {
    // check if they have sent the right header. extract who this user is from the header
    const username = req.username
    const note = req.body.note;
    notes.push({note, username});

    res.json({
        message: "Done!"
    })
})

// GET - get all my notes - AUTHENTICATED ENDPOINT
app.get("/notes", authMiddleWare, (req, res) => {
    const username = req.username
    const userNotes = notes.filter(note => note.username === username)

    res.json({
        notes: userNotes
    })
})

app.get("/", (req, res) => {
    res.sendFile("C:/Users/HP/Documents/ADIMALD CODING/Harkirat/Authentification/index.html");
})

app.get("/signin", (req, res) => {
    res.sendFile("C:/Users/HP/Documents/ADIMALD CODING/Harkirat/Authentification/signin.html");
})

app.get("/signup", (req, res) => {
    res.sendFile("C:/Users/HP/Documents/ADIMALD CODING/Harkirat/Authentification/signup.html");
})

app.listen(4000, () => {
    console.log("Server is working on port 4000")
});