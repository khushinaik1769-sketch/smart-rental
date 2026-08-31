const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

dotenv.config();

const User = require("./models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const adminEmail = "smartrental.test2026@gmail.com";

    const existingAdmin = await User.findOne({
      email: adminEmail,
    });

    if (existingAdmin) {
      console.log("Admin already exists");

      await mongoose.connection.close();
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@123456",
      10
    );

    const admin = await User.create({
      name: "Smart Rental Admin",
      email: adminEmail,
      password: hashedPassword,
      phone: "7774004113",
      role: "admin",
      isEmailVerified: true,
    });

    console.log("=================================");
    console.log("ADMIN CREATED SUCCESSFULLY");
    console.log("=================================");
    console.log("Email:", admin.email);
    console.log("Password: Admin@123456");
    console.log("Role:", admin.role);
    console.log("=================================");

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error(
      "Admin creation failed:",
      error.message
    );

    await mongoose.connection.close();

    process.exit(1);
  }
};

createAdmin();