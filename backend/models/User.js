const mongoose = require("mongoose");
const  bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
            select: false,
        },
    },
    {
        timestamps: true,
    }
);

userSchema.pre("save", async function () {
    if(!this.$isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 12);
});

const USER = mongoose.model("User", userSchema);

module.exports = USER;
