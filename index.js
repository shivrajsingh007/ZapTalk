const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const chat = require("./models/chat");
const methodOverride = require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "Public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

main()
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp");
}

//Index Route
app.get("/chats", async (req, res) => {
  let chats = await chat.find({});
  // console.log(chats);
  res.render("index.ejs", { chats });
});

//New Route
app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});

//Create Route
app.post(("/chats"),(req, res) => {
  let newChat = new chat({
    from : req.body.from,
    to : req.body.to,
    message : req.body.message,
    createdAt:new Date()
  });
  
  newChat.save()
.then(() => {
console.log("Chat saved successfully");
}) 
.catch((err) => {
  console.log(err);
  res.send("Error saving chat");
});

res.redirect("/chats");

});


// Edit Route

app.get("/chats/:id/edit", async (req, res) => {
  let {id} = req.params;
 let chatData = await chat.findById(id);
res.render("edit.ejs", { chat: chatData });

});


//Update Route
app.put("/chats/:id", async (req, res) => {
  let {id}  = req.params;
  let {message : newMsg} = req.body;
  let updatedChat = await chat.findByIdAndUpdate
  (id,

    {message : newMsg},

    {new : true, runValidators : true})

  console.log(updatedChat);
  res.redirect("/chats");

});

//Destroy Route
app.delete("/chats/:id", async (req, res) => {
  let {id} = req.params;
  let DeletedChat = await chat.findByIdAndDelete(id);
  console.log(DeletedChat);
  res.redirect("/chats");
});


//----------------------------------------------------------//
app.get("/", (req, res) => {
  res.send("root is working");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});