const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    })
);

app.use("/api/auth", authRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Express API health Ok!",
    });
});

const startEngine = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT, () => {
            console.log(`The serber is running on port ${process.env.PORT}`);
        });
    }
    catch(error) {
        console.error("Internal server fail to start: ", error.message);
        process.exit(1);
    }
};

startEngine();