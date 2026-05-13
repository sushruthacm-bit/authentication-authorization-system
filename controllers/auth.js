const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { validationResult } = require("express-validator");


// Generate JWT Token
const generateToken = (id, role) => {

  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};


// REGISTER USER
exports.registerUser = async (req, res) => {

  try {

    // Validation Errors
    const errors = validationResult(req);

    if (!errors.isEmpty()) {

      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, email, password, role } = req.body;

    // Check Existing User
    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    // Generate Salt
    const salt = await bcrypt.genSalt(10);

    // Hash Password
    const hashedPassword = await bcrypt.hash(
      password,
      salt
    );

    // Create User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    // Response
    res.status(201).json({

      success: true,

      message: "User registered successfully",

      token: generateToken(
        user._id,
        user.role
      ),

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message
    });
  }
};


// LOGIN USER
exports.loginUser = async (req, res) => {

  try {

    // Validation Errors
    const errors = validationResult(req);

    if (!errors.isEmpty()) {

      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Check User Exists
    const user = await User.findOne({ email });

    if (!user) {

      return res.status(401).json({

        success: false,

        message: "Invalid email or password"
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {

      return res.status(401).json({

        success: false,

        message: "Invalid email or password"
      });
    }

    // Login Success
    res.status(200).json({

      success: true,

      message: "Login successful",

      token: generateToken(
        user._id,
        user.role
      ),

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message
    });
  }
};