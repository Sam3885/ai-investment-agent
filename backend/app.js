const express = require("express");
const cors = require("cors");

const analyzeRoute = require("./routes/analyze");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/analyze", analyzeRoute);

app.get("/", (req, res) => {
    res.json({
        message: "AI Investment Research Agent Backend Running 🚀"
    });
});

module.exports = app;
