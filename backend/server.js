const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// ==========================================
// LOAD ENVIRONMENT VARIABLES FIRST
// ==========================================

dotenv.config();

const connectDB = require("./config/db");

// ==========================================
// ROUTES
// ==========================================

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const savedPropertyRoutes = require("./routes/savedPropertyRoutes");
const rentalRequestRoutes = require("./routes/rentalRequestRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

// OWNER DASHBOARD ROUTE
const ownerDashboardRoutes = require(
  "./routes/ownerDashboardRoutes"
);

// ADMIN DASHBOARD ROUTE
const adminRoutes = require(
  "./routes/adminRoutes"
);

const app = express();

// ==========================================
// DATABASE
// ==========================================

connectDB();

// ==========================================
// MIDDLEWARE
// ==========================================

// Allow frontend to connect
app.use(cors());

// Read JSON data from request body
app.use(express.json());

// Read form data
app.use(
  express.urlencoded({
    extended: true,
  })
);

// ==========================================
// API ROUTES
// ==========================================

// ------------------------------------------
// AUTHENTICATION
// ------------------------------------------

app.use(
  "/api/auth",
  authRoutes
);


// ------------------------------------------
// PROPERTIES
// ------------------------------------------

app.use(
  "/api/properties",
  propertyRoutes
);


// ------------------------------------------
// SAVED PROPERTIES
// ------------------------------------------

app.use(
  "/api/saved-properties",
  savedPropertyRoutes
);


// ------------------------------------------
// RENTAL REQUESTS
// ------------------------------------------

app.use(
  "/api/rental-requests",
  rentalRequestRoutes
);


// ------------------------------------------
// BOOKINGS
// ------------------------------------------

app.use(
  "/api/bookings",
  bookingRoutes
);


// ==========================================
// OWNER DASHBOARD
// ==========================================

app.use(
  "/api/owner",
  ownerDashboardRoutes
);


// ==========================================
// ADMIN DASHBOARD
// ==========================================

app.use(
  "/api/admin",
  adminRoutes
);


// ==========================================
// HOME / TEST ROUTE
// ==========================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "Smart Rental Backend is running!",
  });
});


// ==========================================
// API STATUS TEST ROUTE
// ==========================================

app.get("/api/status", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "Smart Rental API is working!",
  });
});


// ==========================================
// 404 ROUTE
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.originalUrl,
  });
});


// ==========================================
// ERROR HANDLER
// ==========================================

app.use(
  (err, req, res, next) => {
    console.error(
      "Server Error:",
      err
    );

    res.status(
      err.status || 500
    ).json({
      success: false,
      message:
        err.message ||
        "Internal Server Error",
    });
  }
);


// ==========================================
// SERVER
// ==========================================

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});