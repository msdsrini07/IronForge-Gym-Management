
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function resetAdminPassword() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const admin = await User.findOne({
            email: "admin@ironforge.com",
            role: "admin"
        });

        if (!admin) {
            console.log("Admin account not found");
            return;
        }

        const newPassword = process.env.ADMIN_RESET_PASSWORD;

        if (!newPassword || newPassword.length < 12) {
            throw new Error("Set a strong ADMIN_RESET_PASSWORD (minimum 12 characters)");
        }

        admin.password = await bcrypt.hash(newPassword, 10);
        await admin.save();

        console.log("Admin password reset successfully!");
    } catch (error) {
        console.error("Password reset failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

resetAdminPassword();
