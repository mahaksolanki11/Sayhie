const express= require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("path");

const Chat = require("./models/chat.js");

const methodOverride = require("method-override");


app.use(express.static(path.join(__dirname,"./public")))
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs");
app.use(express.urlencoded({extended :true}));
app.use(methodOverride("_method"))

main()
.then(()=>{
    console.log("connectiion established");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/sayhie');
}


app.get("/",(req,res)=>{
    console.log("route is working");
    res.send("route is working")
})

app.get("/chats", async(req,res)=>{
   let chats = await Chat.find();
  // console.log(chats);
   res.render("index.ejs",{ chats });
})
//newchat route
app.get("/chats/new",(req,res)=>{
    res.render("new.ejs")
})
//create new chat
app.post("/chats",(req,res)=>{
    let {from , msg , to} = req.body;
    let newChat = new Chat({
        from :from,
        msg :msg,
        to :to,
        created_at : new Date(),
    });
newChat.save()
.then(()=>{
    console.log("chat successfully saved")
})
.catch((err)=>{
    console.log(err);
})

res.redirect("/chats")
})


//edit route
app.get("/chats/:id/edit",async(req,res)=>{
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});
})
//update route
app.put("/chats/:id",async(req,res)=>{
    let {id} = req.params;
    let {msg : newMsg} = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(id,{msg:newMsg},{runValidators:true, new:true});
    console.log(updatedChat);
    res.redirect("/chats")
})
//destroy route
app.delete("/chats/:id",(res,req)=>{
    let {id} = req.params;
    let DeletedChat = Chat.findByIdAndDelete(id);
    console.log(DeletedChat);
    res.redirect("/chats");
})

app.listen(8080,()=>{
    console.log("server is listening on port 8080")
});