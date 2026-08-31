const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");

const EMAIL = "smartrental.test2026@gmail.com";
const PASSWORD = "Admin@123456";

async function resetAdmin() {
  try {
    // ==========================================
    // CONNECT MONGODB
    // ==========================================

    await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log("MongoDB connected");

    // ==========================================
    // HASH PASSWORD
    // ==========================================

    const hashedPassword =
      await bcrypt.hash(PASSWORD, 10);

    // ==========================================
    // FIND ADMIN
    // ==========================================

    const admin = await User.findOne({
      email: EMAIL,
    });

    // ==========================================
    // IF ADMIN DOES NOT EXIST
    // ==========================================

    if (!admin) {
      await User.create({
        name: "Smart Rental Admin",
        email: EMAIL,
        password: hashedPassword,
        phone: "9999999999",
        role: "admin",
        isEmailVerified: true,
      });

      console.log(
        "Admin created successfully"
      );

      console.log(
        "Email:",
        EMAIL
      );

      console.log(
        "Password:",
        PASSWORD
      );

      process.exit(0);
    }

    // ==========================================
    // UPDATE EXISTING ADMIN
    // ==========================================

    await User.updateOne(
      {
        _id: admin._id,
      },
      {
        $set: {
          password: hashedPassword,
          role: "admin",
          isEmailVerified: true,
          otp: null,
          otpExpiry: null,
        },
      }
    );

    console.log(
      "Admin updated successfully"
    );

    console.log(
      "Email:",
      EMAIL
    );

    console.log(
      "Password:",
      PASSWORD
    );

    process.exit(0);

  } catch (error) {
    console.error(
      "Admin reset error:",
      error
    );

    process.exit(1);
  }
}

resetAdmin();