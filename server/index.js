const express = require("express");
const app = express();
const PORT = 5050;

app.get("/", (req, res) => {
    res.json({message: "Hello from the backend"})
})

app.get("/api", (req, res) => {
    res.json({message: "this is from api get"})
})


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

