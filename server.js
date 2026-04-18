require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const stageRoutes = require("./routes/stageRoutes");
const artistRoutes = require("./routes/artistRoutes");
const concertRoutes = require("./routes/concertRoutes");

const app = express();

app.use(express.json());

app.use("/stages", stageRoutes);
app.use("/artists", artistRoutes);
app.use("/concerts", concertRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Mawazine API with MongoDB is running" });
});

connectDB()
    .then(() => {
        console.log("MongoDB connected");
        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
    });