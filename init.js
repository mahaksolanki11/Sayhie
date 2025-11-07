const mongoose = require("mongoose");

const Chat = require("./models/chat.js");
main()
.then(()=>{
    console.log("connection successfully")
})
.catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/sayhie');
}


const sampleChats = [
  { from: "shreya", to: "mahak", msg: "You forgot your charger again", created_at: new Date() },
  { from: "priya", to: "mahak", msg: "When are you sending the notes?", created_at: new Date() },
  { from: "arjun", to: "mahak", msg: "Are we late or just early for tomorrow?", created_at: new Date() },
  { from: "riya", to: "mahak", msg: "You always bring chaos to group projects", created_at: new Date() },
  { from: "rahul", to: "mahak", msg: "Did you just rename the repo to final_final_v2?", created_at: new Date() },
  { from: "sneha", to: "mahak", msg: "You sent the wrong file again", created_at: new Date() },
  { from: "aman", to: "mahak", msg: "Stop ghosting and reply fast", created_at: new Date() },
  { from: "tanya", to: "mahak", msg: "I saw your meme draft, pure chaos", created_at: new Date() },
  { from: "neha", to: "mahak", msg: "You missed the call again", created_at: new Date() },
  { from: "ravi", to: "mahak", msg: "You owe me a coffee for that bug fix", created_at: new Date() },
  { from: "mohan", to: "mahak", msg: "Don’t tell me you forgot the meeting link", created_at: new Date() },
  { from: "sita", to: "mahak", msg: "Your playlist crashed my mood", created_at: new Date() },
  { from: "deepa", to: "mahak", msg: "You still haven’t sent the pictures", created_at: new Date() },
  { from: "rohit", to: "mahak", msg: "Your code runs only on your laptop", created_at: new Date() },
  { from: "karan", to: "mahak", msg: "How do you always manage to be late?", created_at: new Date() },
  { from: "ananya", to: "mahak", msg: "Your presentation title made me laugh", created_at: new Date() },
  { from: "vikas", to: "mahak", msg: "You renamed the main branch again?", created_at: new Date() },
  { from: "meera", to: "mahak", msg: "You forgot your lunch box here", created_at: new Date() },
  { from: "nisha", to: "mahak", msg: "Your idea actually worked, shocking", created_at: new Date() },
  { from: "arun", to: "mahak", msg: "You’re still debugging, aren’t you?", created_at: new Date() },
];

Chat.insertMany(sampleChats)
  .then(() => console.log(" Sample chat data inserted successfully — all messages sent to Mahak"))
  .catch((err) => console.error(" Error inserting chats:", err));
