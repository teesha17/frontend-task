import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 * 
 * @body    {Object}  req.body
 * @body    {String}  req.body.name - User's full name (required)
 * @body    {String}  req.body.email - User's email address (required, must be unique)
 * @body    {String}  req.body.password - User's password (required, will be hashed)
 * 
 * @returns {Object}  Success response
 * @returns {String}  returns.message - Success message
 * 
 * @error   {Object}  400 - Email already exists
 * @error   {Object}  500 - Registration failed
 * 
 * @example
 * // Request
 * POST /api/auth/register
 * {
 *   "name": "John Doe",
 *   "email": "john@example.com",
 *   "password": "password123"
 * }
 * 
 * // Success Response (200)
 * {
 *   "message": "Registered successfully"
 * }
 * 
 * // Error Response (400)
 * {
 *   "message": "Email already exists"
 * }
 */
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed });

    res.json({ message: "Registered successfully" });
  } catch {
    res.status(500).json({ message: "Registration failed" });
  }
};

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user and return JWT token
 * @access  Public
 * 
 * @body    {Object}  req.body
 * @body    {String}  req.body.email - User's email address (required)
 * @body    {String}  req.body.password - User's password (required)
 * 
 * @returns {Object}  Success response with token and user data
 * @returns {String}  returns.token - JWT token (valid for 7 days)
 * @returns {Object}  returns.user - User object (without password)
 * @returns {String}  returns.user.id - User's MongoDB ID
 * @returns {String}  returns.user.name - User's name
 * @returns {String}  returns.user.email - User's email
 * 
 * @error   {Object}  400 - User not found or wrong password
 * @error   {Object}  500 - Login failed
 * 
 * @example
 * // Request
 * POST /api/auth/login
 * {
 *   "email": "john@example.com",
 *   "password": "password123"
 * }
 * 
 * // Success Response (200)
 * {
 *   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *   "user": {
 *     "id": "507f1f77bcf86cd799439011",
 *     "name": "John Doe",
 *     "email": "john@example.com"
 *   }
 * }
 * 
 * // Error Response (400)
 * {
 *   "message": "User not found"
 * }
 * // or
 * {
 *   "message": "Wrong password"
 * }
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch {
    res.status(500).json({ message: "Login failed" });
  }
};
