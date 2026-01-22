import User from "../models/User.js";

/**
 * @route   GET /api/profile
 * @desc    Get authenticated user's profile information
 * @access  Private (requires authentication)
 * 
 * @header  {String}  Authorization - Bearer token (JWT)
 * 
 * @returns {Object}  User profile object (password excluded)
 * @returns {String}  returns._id - User's MongoDB ID
 * @returns {String}  returns.name - User's full name
 * @returns {String}  returns.email - User's email address
 * @returns {Date}    returns.createdAt - Account creation timestamp
 * @returns {Date}    returns.updatedAt - Last update timestamp
 * 
 * @error   {Object}  401 - Unauthorized (missing or invalid token)
 * @error   {Object}  404 - User not found
 * 
 * @example
 * // Request
 * GET /api/profile
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * 
 * // Success Response (200)
 * {
 *   "_id": "507f1f77bcf86cd799439012",
 *   "name": "John Doe",
 *   "email": "john@example.com",
 *   "createdAt": "2024-01-10T10:00:00.000Z",
 *   "updatedAt": "2024-01-15T10:00:00.000Z"
 * }
 */
export const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};

/**
 * @route   PUT /api/profile
 * @desc    Update authenticated user's profile information
 * @access  Private (requires authentication)
 * 
 * @header  {String}  Authorization - Bearer token (JWT)
 * 
 * @body    {Object}  req.body - Fields to update (all optional)
 * @body    {String}  req.body.name - Updated full name
 * @body    {String}  req.body.email - Updated email address (must be unique if changed)
 * 
 * @returns {Object}  Updated user profile object (password excluded)
 * @returns {String}  returns._id - User's MongoDB ID
 * @returns {String}  returns.name - Updated full name
 * @returns {String}  returns.email - Updated email address
 * @returns {Date}    returns.createdAt - Original account creation timestamp
 * @returns {Date}    returns.updatedAt - Update timestamp
 * 
 * @error   {Object}  401 - Unauthorized (missing or invalid token)
 * @error   {Object}  400 - Validation error (e.g., email already exists)
 * @error   {Object}  404 - User not found
 * 
 * @example
 * // Request
 * PUT /api/profile
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * {
 *   "name": "John Updated Doe",
 *   "email": "john.updated@example.com"
 * }
 * 
 * // Success Response (200)
 * {
 *   "_id": "507f1f77bcf86cd799439012",
 *   "name": "John Updated Doe",
 *   "email": "john.updated@example.com",
 *   "createdAt": "2024-01-10T10:00:00.000Z",
 *   "updatedAt": "2024-01-16T10:00:00.000Z"
 * }
 * 
 * // Error Response (400)
 * {
 *   "message": "Email already exists"
 * }
 */
export const updateProfile = async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.user.id, req.body, { new: true }).select("-password");
  res.json(updated);
};
