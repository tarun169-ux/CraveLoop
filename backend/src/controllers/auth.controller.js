const usermodel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function setAuthCookie(res, token) {
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    });
}

async function registerUser(req, res) {
    try {
        const { fullname, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await usermodel.create({
            fullname,
            email,
            password: hashedPassword
        });

        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        setAuthCookie(res, token);
        return res.status(201).json({
            token,
            message: "User registered successfully",
            user: {
                id: newUser._id,
                fullname: newUser.fullname,
                email: newUser.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Error registering user", error: error.message });
    }
}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        const user = await usermodel.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        setAuthCookie(res, token);
        return res.status(200).json({ token, message: "User logged in successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Error logging in", error: error.message });
    }
}
function logoutUser(req, res) {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });
    return res.status(200).json({ message: "User logged out successfully" });
}

async function registerFoodPartner(req, res) {
    try {
        const { name, email, password, address, phone } = req.body;
        const existingAccount = await foodPartnerModel.findOne({ email });
        if (existingAccount) {
            return res.status(400).json({ message: "Account already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const foodPartner = await foodPartnerModel.create({
            name,
            email,
            password: hashedPassword,
            address,
            phone
        });
        const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        setAuthCookie(res, token);
        return res.status(201).json({
            token,
            message: "Food partner registered successfully",
            foodPartner: {
                id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Error registering food partner", error: error.message });
    }
}

async function loginFoodPartner(req, res) {
    try {
        const { email, password } = req.body;
        const foodPartner = await foodPartnerModel.findOne({ email });

        if (!foodPartner || !(await bcrypt.compare(password, foodPartner.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        setAuthCookie(res, token);
        return res.status(200).json({
            token,
            message: "Food partner logged in successfully",
            foodPartner: {
                id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Error logging in food partner", error: error.message });
    }
}

function logoutFoodPartner(req, res) {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });
    return res.status(200).json({ message: "Food partner logged out successfully" });
}
   
async function getCurrentUser(req, res) {
    return res.status(200).json({
        user: {
            id: req.user._id,
            fullname: req.user.fullname,
            email: req.user.email
        }
    });
}

async function getCurrentFoodPartner(req, res) {
    return res.status(200).json({
        foodPartner: {
            id: req.foodPartner._id,
            name: req.foodPartner.name,
            email: req.foodPartner.email
        }
    });
}










module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner,
    getCurrentUser, 
    getCurrentFoodPartner
    
};