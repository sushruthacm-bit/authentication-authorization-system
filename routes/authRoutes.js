const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/auth");

const { body } = require("express-validator");


// REGISTER ROUTE
router.post(
  "/register",

  [
    body("name")
      .notEmpty()
      .withMessage("Name is required"),

    body("email")
      .isEmail()
      .withMessage("Valid email required"),

    body("password")
      .isLength({ min: 6 })
      .withMessage(
        "Password must be at least 6 characters"
      )
  ],

  registerUser
);


// LOGIN ROUTE
router.post(
  "/login",

  [
    body("email")
      .isEmail()
      .withMessage("Valid email required"),

    body("password")
      .notEmpty()
      .withMessage("Password is required")
  ],

  loginUser
);

module.exports = router;