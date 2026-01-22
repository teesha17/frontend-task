import Blog from "../models/Blog.js";

/**
 * @route   POST /api/blogs
 * @desc    Create a new blog post
 * @access  Private (requires authentication)
 * 
 * @header  {String}  Authorization - Bearer token (JWT)
 * 
 * @body    {Object}  req.body
 * @body    {String}  req.body.title - Blog title (required)
 * @body    {String}  req.body.content - Blog content (required)
 * @body    {String}  req.body.description - Short description of the blog
 * @body    {Array}  req.body.category - Array of category strings
 * @body    {String}  req.body.coverImage - URL to cover image
 * @body    {String}  req.body.date - Publication date (ISO string)
 * 
 * @returns {Object}  Created blog object with author information
 * @returns {String}  returns._id - Blog MongoDB ID
 * @returns {String}  returns.title - Blog title
 * @returns {String}  returns.content - Blog content
 * @returns {String}  returns.description - Blog description
 * @returns {Array}   returns.category - Blog categories
 * @returns {String}  returns.coverImage - Cover image URL
 * @returns {Date}    returns.date - Publication date
 * @returns {Object}  returns.author - Author information (from req.user.id)
 * @returns {Date}    returns.createdAt - Creation timestamp
 * @returns {Date}    returns.updatedAt - Update timestamp
 * 
 * @error   {Object}  401 - Unauthorized (missing or invalid token)
 * @error   {Object}  500 - Server error
 * 
 * @example
 * // Request
 * POST /api/blogs
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * {
 *   "title": "My First Blog",
 *   "content": "This is the content of my blog post...",
 *   "description": "A short description",
 *   "category": ["Technology", "Programming"],
 *   "coverImage": "https://example.com/image.jpg",
 *   "date": "2024-01-15T10:00:00.000Z"
 * }
 * 
 * // Success Response (200)
 * {
 *   "_id": "507f1f77bcf86cd799439011",
 *   "title": "My First Blog",
 *   "content": "This is the content of my blog post...",
 *   "description": "A short description",
 *   "category": ["Technology", "Programming"],
 *   "coverImage": "https://example.com/image.jpg",
 *   "date": "2024-01-15T10:00:00.000Z",
 *   "author": "507f1f77bcf86cd799439012",
 *   "createdAt": "2024-01-15T10:00:00.000Z",
 *   "updatedAt": "2024-01-15T10:00:00.000Z"
 * }
 */
export const createBlog = async (req, res) => {
  const blog = await Blog.create({
    ...req.body,
    author: req.user.id
  });
  res.json(blog);
};

/**
 * @route   GET /api/blogs
 * @desc    Get all blog posts from all users
 * @access  Public
 * 
 * @returns {Array}   Array of blog objects with populated author information
 * @returns {Object}  returns[]._id - Blog MongoDB ID
 * @returns {String}  returns[].title - Blog title
 * @returns {String}  returns[].content - Blog content
 * @returns {String}  returns[].description - Blog description
 * @returns {Array}   returns[].category - Blog categories
 * @returns {String}  returns[].coverImage - Cover image URL
 * @returns {Date}    returns[].date - Publication date
 * @returns {Object}  returns[].author - Author object with name and email
 * @returns {String}  returns[].author._id - Author's MongoDB ID
 * @returns {String}  returns[].author.name - Author's name
 * @returns {String}  returns[].author.email - Author's email
 * @returns {Date}    returns[].createdAt - Creation timestamp
 * @returns {Date}    returns[].updatedAt - Update timestamp
 * 
 * @example
 * // Request
 * GET /api/blogs
 * 
 * // Success Response (200)
 * [
 *   {
 *     "_id": "507f1f77bcf86cd799439011",
 *     "title": "My First Blog",
 *     "content": "This is the content...",
 *     "description": "A short description",
 *     "category": ["Technology"],
 *     "coverImage": "https://example.com/image.jpg",
 *     "date": "2024-01-15T10:00:00.000Z",
 *     "author": {
 *       "_id": "507f1f77bcf86cd799439012",
 *       "name": "John Doe",
 *       "email": "john@example.com"
 *     },
 *     "createdAt": "2024-01-15T10:00:00.000Z",
 *     "updatedAt": "2024-01-15T10:00:00.000Z"
 *   }
 * ]
 */
export const getBlogs = async (req, res) => {
  const blogs = await Blog.find().populate("author", "name email");
  res.json(blogs);
};

/**
 * @route   GET /api/blogs/:id
 * @desc    Get a single blog post by ID
 * @access  Public
 * 
 * @param   {String}  req.params.id - Blog MongoDB ID
 * 
 * @returns {Object}  Blog object with populated author information
 * @returns {String}  returns._id - Blog MongoDB ID
 * @returns {String}  returns.title - Blog title
 * @returns {String}  returns.content - Blog content
 * @returns {String}  returns.description - Blog description
 * @returns {Array}   returns.category - Blog categories
 * @returns {String}  returns.coverImage - Cover image URL
 * @returns {Date}    returns.date - Publication date
 * @returns {Object}  returns.author - Author object with name and email
 * @returns {String}  returns.author._id - Author's MongoDB ID
 * @returns {String}  returns.author.name - Author's name
 * @returns {String}  returns.author.email - Author's email
 * @returns {Date}    returns.createdAt - Creation timestamp
 * @returns {Date}    returns.updatedAt - Update timestamp
 * 
 * @error   {Object}  404 - Blog not found
 * 
 * @example
 * // Request
 * GET /api/blogs/507f1f77bcf86cd799439011
 * 
 * // Success Response (200)
 * {
 *   "_id": "507f1f77bcf86cd799439011",
 *   "title": "My First Blog",
 *   "content": "This is the content...",
 *   "description": "A short description",
 *   "category": ["Technology"],
 *   "coverImage": "https://example.com/image.jpg",
 *   "date": "2024-01-15T10:00:00.000Z",
 *   "author": {
 *     "_id": "507f1f77bcf86cd799439012",
 *     "name": "John Doe",
 *     "email": "john@example.com"
 *   },
 *   "createdAt": "2024-01-15T10:00:00.000Z",
 *   "updatedAt": "2024-01-15T10:00:00.000Z"
 * }
 * 
 * // Error Response (404)
 * {
 *   "message": "Blog not found"
 * }
 */
export const getBlogById = async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate("author", "name email");
  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }
  res.json(blog);
};

/**
 * @route   GET /api/blogs/my
 * @desc    Get all blog posts created by the authenticated user
 * @access  Private (requires authentication)
 * 
 * @header  {String}  Authorization - Bearer token (JWT)
 * 
 * @returns {Array}   Array of blog objects created by the user
 * @returns {Object}  returns[]._id - Blog MongoDB ID
 * @returns {String}  returns[].title - Blog title
 * @returns {String}  returns[].content - Blog content
 * @returns {String}  returns[].description - Blog description
 * @returns {Array}   returns[].category - Blog categories
 * @returns {String}  returns[].coverImage - Cover image URL
 * @returns {Date}    returns[].date - Publication date
 * @returns {Object}  returns[].author - Author MongoDB ID (same as authenticated user)
 * @returns {Date}    returns[].createdAt - Creation timestamp
 * @returns {Date}    returns[].updatedAt - Update timestamp
 * 
 * @error   {Object}  401 - Unauthorized (missing or invalid token)
 * 
 * @example
 * // Request
 * GET /api/blogs/my
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * 
 * // Success Response (200)
 * [
 *   {
 *     "_id": "507f1f77bcf86cd799439011",
 *     "title": "My First Blog",
 *     "content": "This is the content...",
 *     "description": "A short description",
 *     "category": ["Technology"],
 *     "coverImage": "https://example.com/image.jpg",
 *     "date": "2024-01-15T10:00:00.000Z",
 *     "author": "507f1f77bcf86cd799439012",
 *     "createdAt": "2024-01-15T10:00:00.000Z",
 *     "updatedAt": "2024-01-15T10:00:00.000Z"
 *   }
 * ]
 */
export const getMyBlogs = async (req, res) => {
  const blogs = await Blog.find({ author: req.user.id });
  res.json(blogs);
};

/**
 * @route   PUT /api/blogs/:id
 * @desc    Update a blog post by ID
 * @access  Private (requires authentication, must be blog owner)
 * 
 * @header  {String}  Authorization - Bearer token (JWT)
 * 
 * @param   {String}  req.params.id - Blog MongoDB ID
 * 
 * @body    {Object}  req.body - Fields to update (all optional)
 * @body    {String}  req.body.title - Updated blog title
 * @body    {String}  req.body.content - Updated blog content
 * @body    {String}  req.body.description - Updated description
 * @body    {Array}   req.body.category - Updated categories array
 * @body    {String}  req.body.coverImage - Updated cover image URL
 * @body    {String}  req.body.date - Updated publication date
 * 
 * @returns {Object}  Updated blog object
 * @returns {String}  returns._id - Blog MongoDB ID
 * @returns {String}  returns.title - Updated blog title
 * @returns {String}  returns.content - Updated blog content
 * @returns {String}  returns.description - Updated description
 * @returns {Array}   returns.category - Updated categories
 * @returns {String}  returns.coverImage - Updated cover image URL
 * @returns {Date}    returns.date - Updated publication date
 * @returns {Object}  returns.author - Author MongoDB ID
 * @returns {Date}    returns.createdAt - Original creation timestamp
 * @returns {Date}    returns.updatedAt - Update timestamp
 * 
 * @error   {Object}  401 - Unauthorized (missing or invalid token)
 * @error   {Object}  404 - Blog not found
 * 
 * @example
 * // Request
 * PUT /api/blogs/507f1f77bcf86cd799439011
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * {
 *   "title": "Updated Blog Title",
 *   "content": "Updated content...",
 *   "category": ["Technology", "Updated"]
 * }
 * 
 * // Success Response (200)
 * {
 *   "_id": "507f1f77bcf86cd799439011",
 *   "title": "Updated Blog Title",
 *   "content": "Updated content...",
 *   "description": "A short description",
 *   "category": ["Technology", "Updated"],
 *   "coverImage": "https://example.com/image.jpg",
 *   "date": "2024-01-15T10:00:00.000Z",
 *   "author": "507f1f77bcf86cd799439012",
 *   "createdAt": "2024-01-15T10:00:00.000Z",
 *   "updatedAt": "2024-01-16T10:00:00.000Z"
 * }
 */
export const updateBlog = async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(blog);
};

/**
 * @route   DELETE /api/blogs/:id
 * @desc    Delete a blog post by ID
 * @access  Private (requires authentication, must be blog owner)
 * 
 * @header  {String}  Authorization - Bearer token (JWT)
 * 
 * @param   {String}  req.params.id - Blog MongoDB ID
 * 
 * @returns {Object}  Success response
 * @returns {String}  returns.message - Success message
 * 
 * @error   {Object}  401 - Unauthorized (missing or invalid token)
 * @error   {Object}  404 - Blog not found
 * 
 * @example
 * // Request
 * DELETE /api/blogs/507f1f77bcf86cd799439011
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * 
 * // Success Response (200)
 * {
 *   "message": "Deleted successfully"
 * }
 */
export const deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};
