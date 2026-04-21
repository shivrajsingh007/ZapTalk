const mongoose = require("mongoose");
const chat = require("./models/chat");

main()
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp");

}


let allChats = [ 
    {
  from : "Alice",
  to : "Bob",
  message : "Hello Bob!",
  createdAt : new Date()
},
{
  from : "shiv",
  to : "rahul",
  message : "lund lelo!",
  createdAt : new Date()
},
{
  from : "dev",
  to : "mohit",
  message : "Bhai Bhai",
  createdAt : new Date()
}
];

chat.insertMany(allChats)
