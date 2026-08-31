const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ==========================================
    // USER NAME
    // ==========================================

    name: {
      type: String,
      required: true,
      trim: true,
    },


    // ==========================================
    // EMAIL
    // ==========================================

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },


    // ==========================================
    // PASSWORD
    // ==========================================

    password: {
      type: String,
      required: true,
      minlength: 6,
    },


    // ==========================================
    // PHONE
    // ==========================================

    phone: {
      type: String,
      required: true,
      trim: true,
    },


    // ==========================================
    // ROLE
    // tenant / owner / admin
    // ==========================================

    role: {
      type: String,

      enum: [
        "tenant",
        "owner",
        "admin",
      ],

      default: "tenant",
    },


    // ==========================================
    // EMAIL VERIFICATION
    // ==========================================

    isEmailVerified: {
      type: Boolean,
      default: false,
    },


    // ==========================================
    // OTP
    // ==========================================

    otp: {
      type: String,
      default: null,
    },


    // ==========================================
    // OTP EXPIRY
    // ==========================================

    otpExpiry: {
      type: Date,
      default: null,
    },
  },

  {
    timestamps: true,
  }
);


// ==========================================
// USER MODEL
// ==========================================

const User =
  mongoose.model(
    "User",
    userSchema
  );


// ==========================================
// EXPORT
// ==========================================

module.exports = User;