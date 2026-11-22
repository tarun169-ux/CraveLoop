

const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

// User authentication APIs
router.post("/user/register", authController.registerUser);
router.post("/user/login", authController.loginUser);
router.get("/user/logout", authController.logoutUser);
router.get(
    "/user/me",
    authMiddleware.authUserMiddleware,
    authController.getCurrentUser
);

// Food partner authentication APIs
router.post("/food-partner/register", authController.registerFoodPartner);
router.post("/food-partner/login", authController.loginFoodPartner);
router.get("/food-partner/logout", authController.logoutFoodPartner);
router.get(
    "/food-partner/me",
    authMiddleware.authFoodPartnerMiddleware,
    authController.getCurrentFoodPartner
);

module.exports = router;
