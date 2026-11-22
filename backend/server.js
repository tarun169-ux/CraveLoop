//start server
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const app = require("./src/app");
const connectDB = require("./src/db/db");



async function startServer() {
    await connectDB();
    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
}


startServer().catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exitCode = 1;
});
