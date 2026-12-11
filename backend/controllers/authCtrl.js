
const User = require("../models/User");

const userRegistration = async (req, res) => {
    try {
        const {userName, userEmail, userPassword, confirmPassword} = req.body;
        
        if (!userName || !userEmail || !userPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are needed to be filled"
            });
        }

        const UserName = userName.trim().toLoweCase();
        const UserEmail = userEmail.trim().toUpperCase();

        const usernameRegex = /^[a-z0-9_]{3,20}$/;
        const useremailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

        if (!usernameRegex.test(UserName)) {
            return res.status(400).json({
                success: false,
                message: "username must be 3-20 characters and contain only letters, numbers, or underscores"
            });
        }

        if (!useremailRegex.test(UserEmail)) {
            return res.status(400).json({
                success: false,
                message: "enter a valid email"
            });
        }

        if (!passwordRegex.test(userPassword)) {
            return res.status(400).json({
                success: false,
                message: "password must contain at least 8 characters, including uppercase, lowercase, number, and special character"
            });
        }

        if (userPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "password do not match"
            });
        }

        const userExist = await User.findOne({
            $or : [
                {userName: UserName},
                {userEmail: UserEmail}
            ]
        })

        if (userExist) {
            const existField = (userExist.userName === UserName)? "Username":"Email";
            return res.status(409).json({
                success: false,
                message: `${existField} is already exist`
            });
        }

        const newUser = new User({
            userName: UserName,
            userEmail: UserEmail,
            userPassword
        });

        await newUser.save();

        return res.status(201).json({
            success: true,
            message: "Resgistration successfully done!",
            user: {
                id: newUser._id,
                username: newUser.userName,
                email: newUser.userEmail
            }
        });
    } catch (error) {
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || {})[0];

            return res.status(409).json({
                success: false,
                message: `${field || "Username or email"} is already registered.`
            });
        }

        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

module.exports = {userRegistration};