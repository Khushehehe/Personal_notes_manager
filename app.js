const express= require("express");
const path= require("path");
const app= express();

app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const port= 8080;

let notes= [
    {
        title: "Harry potter",
        content: "The way to Hogwarts is through platform 9 1/3. You should hit the wall between platform 9 and 10."
    }
];

app.get("/", (req, res)=>{
    res.render("home.ejs", {notes});
});

app.post("/newNote", (req, res)=>{
    let {title, content}= req.body;
    notes.push({title, content});
    res.redirect("/");
})

app.listen(port, (req, res)=>{
    console.log(`App is listening on port ${port}`);
});