//create server 
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const foodRoutes = require("./routes/food.routes");

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());

// Request logger
// Request logger
app.use((req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - start;

        console.log("\n-------------------------------------------");
        console.log(`[${new Date().toISOString()}]`);
        console.log(`${req.method} ${req.url} → ${res.statusCode} (${duration}ms)`);
        console.log("-------------------------------------------");
    });
    

    next();
});

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);

module.exports = app;
