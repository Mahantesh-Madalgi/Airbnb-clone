//core module
require('dotenv').config();
const path = require("path");
const mongoose=require("mongoose")
const rootDir = require("./utils/pathutil");
const express = require("express");
const {userRouter} = require("./routes/userRoute");
const {hostRouter} = require("./routes/hostRoute");
const mongo_url="mongodb://127.0.0.1:27017/airbnb_project"

const app = express();
app.set('view engine','ejs')

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(rootDir, "/public")));

app.get("/", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views","store", "index.html"));
});

app.use(userRouter);
app.use(hostRouter);

app.use((req, res, next) => {
  res.render('./store/error')
});


const port = process.env.PORT;

mongoose.connect(mongo_url).then(()=>{
  console.log("db connected")
app.listen(port, () => {
  console.log(`server is listening at http://localhost:${port}`);
});
}).catch((err)=>{
  console.log("couldn't connect to database",err)
})