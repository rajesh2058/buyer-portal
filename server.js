require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const verifyToken = require("./middleware/auth");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// auth routes
app.use("/api/auth", authRoutes);

// protected route
app.get("/api/protected", verifyToken, (req, res) => {
  res.json({
    message: "You are authorized ✅",
    user: req.user
  });
});

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
//connect favourites from route favourites.js
const favouriteRoutes = require("./routes/favourites");
app.use("/api/favourites", favouriteRoutes);

// frontend access from public
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));