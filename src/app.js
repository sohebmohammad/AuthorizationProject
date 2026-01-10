// app.ccaconst express = require("express");
const express = require("express")
const cors = require("cors");
const userRoutes = require("./modules/user");
const adminRoutes = require("./modules/admin");
const morgan = require("morgan");
const app = express();              // Create an Express application
// Middleware configuration
app.use(express.json());            // Parse incoming JSON requests
app.use(express.urlencoded({ extended: false }));  // Parse URL-encoded data
app.use(cors({
    origin: "http://localhost:3000",                   // Allow requests from any origin
}));
app.use(morgan('dev'));
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);     // Enable CORS for cross-origin requests
module.exports = app;                // Export the configured app