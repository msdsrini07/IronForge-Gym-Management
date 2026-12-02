
const mongoose = require("mongoose");
const Counter = require("./Counter");
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        memberId: {
             type: String,
             unique: true,
             sparse: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["customer", "admin"],
            default: "customer"
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// =========================================
// AUTOMATIC 5-DIGIT MEMBER ID GENERATION
// =========================================

userSchema.pre("save", async function () {

    // New customer accounts-ku mattum ID generate pannuvom
    if (
        !this.isNew ||
        this.role !== "customer" ||
        this.memberId
    ) {
        return;
    }

    // Initialize counter if it does not exist
    try {

        await Counter.updateOne(
            { _id: "memberId" },
            {
                $setOnInsert: {
                    seq: 10000
                }
            },
            { upsert: true }
        );

    } catch (error) {

        // Another simultaneous registration may create it first
        if (error.code !== 11000) {
            throw error;
        }

    }

    // Generate the next unique ID atomically
    const counter = await Counter.findOneAndUpdate(
        { _id: "memberId" },
        { $inc: { seq: 1 } },
        { new: true }
    );

    if (!counter || counter.seq > 99999) {
        throw new Error("5-digit Member ID limit reached.");
    }

    this.memberId = String(counter.seq);

});

module.exports = mongoose.model("User", userSchema);
