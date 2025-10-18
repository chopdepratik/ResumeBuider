import User from "../model/auth.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import axios from "axios";
import crypto from "crypto";

export const registerUser = async (req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        if (!username || !email || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        if (password.trim().length < 6) {
            return res.status(400).json({
                success: false,
                message: "Minimum length of password should be 6",
            });
        }

        if (password.trim() !== confirmPassword.trim()) {
            return res.status(400).json({
                success: false,
                message: "Password and Confirm Password do not match",
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email is already registered",
            });
        }

        const hashPassword = await bcrypt.hash(password.trim(), 10);


        const profileImageUrl = req.file ? req.file.path : null;

        await User.create({
            username,
            email,
            password: hashPassword,
            profileImage: profileImageUrl, // use consistent camelCase
        });

        res.status(201).json({
            success: true,
            message: "User registered successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const loggedIn = async (req, res) => {
    try {
        const userId = req.user_id;

        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User does not exist",
            });
        }

        res.status(200).json({
            success: true,
            message: "User logged in",
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


export const LinkedInLogin = async (req, res) => {
    const authURL = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${process.env.LINKEDIN_CLIENT_ID}&redirect_uri=${encodeURIComponent(
        process.env.LINKEDIN_REDIRECT_URI
    )}&scope=openid%20profile%20email`;
    res.redirect(authURL);
};

// Step 2: Handle callback
export const LinkedInCallback = async (req, res) => {
    try {
        const code = req.query.code;
        if (!code) {
            return res.status(400).json({ success: false, message: "Authorization code missing" });
        }

        // Step 3: Exchange code for access token
        const tokenRes = await axios.post("https://www.linkedin.com/oauth/v2/accessToken", null, {
            params: {
                grant_type: "authorization_code",
                code,
                redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
                client_id: process.env.LINKEDIN_CLIENT_ID,
                client_secret: process.env.LINKEDIN_CLIENT_SECRET,
            },
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
        });

        const accessToken = tokenRes.data.access_token;

        // Step 4: Get user info from LinkedIn OpenID endpoint
        const userInfoRes = await axios.get("https://api.linkedin.com/v2/userinfo", {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        const linkedInUser = userInfoRes.data;
        const email = linkedInUser.email;
        const name = linkedInUser.name;

        // Step 5: Check if user exists
        let user = await User.findOne({ email });
        const randomPassword = crypto.randomBytes(32).toString("hex");
        if (!user) {
            user = await User.create({
                name: name,
                email: email,
                password: randomPassword, // not known to anyone
                linkedinId: linkedInUser.sub,
            });
        }

        // Step 6: Generate your JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        res.status(200).json({
            success: true,
            message: "LinkedIn login successful",
            token,
            user,
        });
    } catch (error) {
        console.error("LinkedIn login error:", error.response?.data || error.message);
        res.status(500).json({
            success: false,
            message: "LinkedIn login failed",
            error: error.response?.data || error.message,
        });
    }
}