const express = require("express");
const app = express();
const port = 8080;

app.get("/register",(req,res)=>{
    res.send("standard GET resposse");
});

app.post("/register",(req,res)=>{
    res.send("standard POST resposse");
});

app.listen(port,() => {
    console.log(`listening to port ${port}`);
});