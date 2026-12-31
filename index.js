const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
const session = require("express-session");
const { supabase } = require("./connection"); // ✅ Just initialize client

const adminRoutes = require("./routes/adminRoutes");
const apiRoutes = require("./routes/api");
const productroute = require("./routes/productroute");
const authRoutes = require("./routes/auth");

const app = express();

// Middleware
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(cors());
// app.use(express.static("public"));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));
// app.use(express.static(path.join(__dirname, "../frontend")));

const PORT = process.env.PORT || 3000;

app.set("trust proxy", 1);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: "auto",
      httpOnly: true,
      sameSite: "lax"
    }
  })
);

// Routes
app.use("/", adminRoutes);
app.use("/api", apiRoutes);
app.use("/product", productroute);
app.use("/", authRoutes);


app.get("/", (req, res) => {
  res.send("🚀 UrbanMedex Backend (Supabase) is running successfully!");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
