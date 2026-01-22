# API Documentation

This document provides a comprehensive overview of all API endpoints in the Blog API.

## Base URL
```
http://localhost:5000/api
```

## Authentication

Most endpoints require authentication using JWT (JSON Web Token). Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Tokens are valid for 7 days and are returned upon successful login.

---

## Authentication Endpoints

### Register User
- **Route:** `POST /api/auth/register`
- **Access:** Public
- **Description:** Register a new user account
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Success Response (200):**
  ```json
  {
    "message": "Registered successfully"
  }
  ```
- **Error Responses:**
  - `400`: Email already exists
  - `500`: Registration failed

### Login
- **Route:** `POST /api/auth/login`
- **Access:** Public
- **Description:** Authenticate user and receive JWT token
- **Request Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Success Response (200):**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```
- **Error Responses:**
  - `400`: User not found or wrong password
  - `500`: Login failed

---

## Blog Endpoints

### Get All Blogs
- **Route:** `GET /api/blogs`
- **Access:** Public
- **Description:** Retrieve all blog posts from all users
- **Success Response (200):** Array of blog objects with populated author information
- **Example Response:**
  ```json
  [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "My First Blog",
      "content": "Blog content...",
      "description": "Short description",
      "category": ["Technology"],
      "coverImage": "https://example.com/image.jpg",
      "date": "2024-01-15T10:00:00.000Z",
      "author": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    }
  ]
  ```

### Get Blog by ID
- **Route:** `GET /api/blogs/:id`
- **Access:** Public
- **Description:** Retrieve a single blog post by its ID
- **URL Parameters:**
  - `id` (String): Blog MongoDB ID
- **Success Response (200):** Blog object with populated author information
- **Error Responses:**
  - `404`: Blog not found

### Get My Blogs
- **Route:** `GET /api/blogs/my`
- **Access:** Private (requires authentication)
- **Description:** Retrieve all blog posts created by the authenticated user
- **Success Response (200):** Array of blog objects created by the user
- **Error Responses:**
  - `401`: Unauthorized (missing or invalid token)

### Create Blog
- **Route:** `POST /api/blogs`
- **Access:** Private (requires authentication)
- **Description:** Create a new blog post
- **Request Body:**
  ```json
  {
    "title": "My First Blog",
    "content": "Blog content...",
    "description": "Short description",
    "category": ["Technology", "Programming"],
    "coverImage": "https://example.com/image.jpg",
    "date": "2024-01-15T10:00:00.000Z"
  }
  ```
- **Success Response (200):** Created blog object
- **Error Responses:**
  - `401`: Unauthorized (missing or invalid token)
  - `500`: Server error

### Update Blog
- **Route:** `PUT /api/blogs/:id`
- **Access:** Private (requires authentication, must be blog owner)
- **Description:** Update an existing blog post
- **URL Parameters:**
  - `id` (String): Blog MongoDB ID
- **Request Body:** (All fields optional)
  ```json
  {
    "title": "Updated Title",
    "content": "Updated content...",
    "category": ["Technology", "Updated"]
  }
  ```
- **Success Response (200):** Updated blog object
- **Error Responses:**
  - `401`: Unauthorized (missing or invalid token)
  - `404`: Blog not found

### Delete Blog
- **Route:** `DELETE /api/blogs/:id`
- **Access:** Private (requires authentication, must be blog owner)
- **Description:** Delete a blog post
- **URL Parameters:**
  - `id` (String): Blog MongoDB ID
- **Success Response (200):**
  ```json
  {
    "message": "Deleted successfully"
  }
  ```
- **Error Responses:**
  - `401`: Unauthorized (missing or invalid token)
  - `404`: Blog not found

---

## Profile Endpoints

### Get Profile
- **Route:** `GET /api/profile`
- **Access:** Private (requires authentication)
- **Description:** Get authenticated user's profile information
- **Success Response (200):**
  ```json
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-10T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
  ```
- **Error Responses:**
  - `401`: Unauthorized (missing or invalid token)
  - `404`: User not found

### Update Profile
- **Route:** `PUT /api/profile`
- **Access:** Private (requires authentication)
- **Description:** Update authenticated user's profile information
- **Request Body:** (All fields optional)
  ```json
  {
    "name": "John Updated Doe",
    "email": "john.updated@example.com"
  }
  ```
- **Success Response (200):** Updated user profile object (password excluded)
- **Error Responses:**
  - `401`: Unauthorized (missing or invalid token)
  - `400`: Validation error (e.g., email already exists)
  - `404`: User not found

---

## Error Response Format

All error responses follow this format:

```json
{
  "message": "Error description"
}
```

## Status Codes

- `200`: Success
- `400`: Bad Request (validation error, missing fields, etc.)
- `401`: Unauthorized (missing or invalid authentication token)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error

---

## Notes

- All dates are in ISO 8601 format
- MongoDB ObjectIds are used for all `_id` fields
- Passwords are hashed using bcrypt before storage
- JWT tokens expire after 7 days
- Blog author is automatically set from the authenticated user's ID when creating blogs
