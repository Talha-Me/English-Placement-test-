// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  phone: { type: String, unique: true, required: true },
  password: { type: String, required: true },

  // Verification Optional
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String },

  // RESET PASSWORD TOKEN (old token method)
  resetToken: { type: String },
  resetTokenExpire: { type: Date },

  //  OTP method 
  otp: { type: String },
  otpExpire: { type: Date }

}, { timestamps: true });

export default mongoose.model("User", userSchema);
