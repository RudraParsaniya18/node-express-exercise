const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());


app.get("/",(req,res) => {
    res.send("E-commerce API is running")
});

app.post("/users", (req, res) => {
    const userData = req.body;

    res.json({
        message: "User created successfullyy",   
        user: userData
    }); 

});

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
})