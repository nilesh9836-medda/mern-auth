
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userRegistration = async (req, res) => {
    try {
        
        const {username, email, password, confirmPassword} = req.body;
        
        if (typeof username !== "string" || 
            typeof email !== "string" || 
            typeof password !== "string" || 
            typeof confirmPassword !== "string") {
            return res.status(400).json({
                success: false,
                message: "All fields are needed to be filled"
            });
        }

        if (!username.trim() || !email.trim() || !password || !confirmPassword ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const UserName = username.trim().toLowerCase();
        const UserEmail = email.trim().toLowerCase();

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

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                success: false,
                message: "password must contain at least 8 characters, including uppercase, lowercase, number, and special character"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "password do not match"
            });
        }

        const userExist = await User.findOne({
            $or : [
                {username: UserName},
                {email: UserEmail}
            ]
        })

        if (userExist) {
            const existField = (userExist.username === UserName)? "Username":"Email";
            return res.status(409).json({
                success: false,
                message: `${existField} is already exist`
            });
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                success: false,
                message: "Password must not exceed 72 bytes."
            });
        }

        const newUser = new User({
            username: UserName,
            email: UserEmail,
            password: password
        });

        await newUser.save();

        return res.status(201).json({
            success: true,
            message: "Resgistration successfully done!",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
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

const userLogin = async (req, res) => {
    try {
        const {identifier, password} = req.body;

        if (typeof identifier !== "string" || typeof password !== "string" || !identifier.trim() || !password) {
            return res.status(400).json({
                success: false,
                message: "Username/email and password are required."
            });
        }

        const loginIdentifier = identifier.trim().toLowerCase();

        const user = await User.findOne({
            $or: [
                {username: loginIdentifier},
                {email: loginIdentifier}
            ]
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid username/email or password."
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if(!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid username/email or password."
            });
        }

        const token = jwt.sign ({userId: user._id}, process.env.JWT_SECRET, {expiresIn: "1d"});

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "none",
            maxAge: 24*60*60*1000
        });

        return res.status(200).json({
            success: true,
            message: "Login successful!",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    }
    catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Authenticated user retrieved successfully.",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    }
    catch (error) {
        console.error("Get current user error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}


const userLogout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "none",
            
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful!"
        });

    } catch (error) {
        console.error("Logout error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};


module.exports = {userRegistration, userLogin, getCurrentUser, userLogout};