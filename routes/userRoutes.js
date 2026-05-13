const express = require("express");

const {
  getAllUsers,
  deleteUser,
  getProfile,
  updateProfile
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

const {
  authorizeRoles
} = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteUser
);

router.get(
  "/profile",
  protect,
  authorizeRoles("student", "admin"),
  getProfile
);

router.put(
  "/profile",
  protect,
  authorizeRoles("student", "admin"),
  updateProfile
);

module.exports = router;