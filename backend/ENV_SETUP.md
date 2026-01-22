# Environment Variables Setup

This document explains how to set up environment variables for the backend application.

## Quick Start

1. Copy the example environment file:
   ```bash
   cp env.example .env
   ```

2. Edit the `.env` file and fill in your actual values (see below for details).

3. The application will automatically load the `.env` file on startup.

## Required Environment Variables

### PORT
- **Description:** Port number for the server to listen on
- **Default:** 5000 (if not set)
- **Example:** `PORT=5000`

### MONGO_URI
- **Description:** MongoDB connection string
- **Required:** Yes
- **Local MongoDB Example:** 
  ```
  MONGO_URI=mongodb://localhost:27017/blog-app
  ```
- **MongoDB Atlas Example:**
  ```
  MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-app?retryWrites=true&w=majority
  ```
- **Note:** Replace `username`, `password`, and `cluster` with your actual MongoDB Atlas credentials

### JWT_SECRET
- **Description:** Secret key used to sign and verify JWT tokens
- **Required:** Yes
- **Security:** Use a strong, random string in production
- **Generate a secure secret:**
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- **Example:** 
  ```
  JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
  ```

## Example .env File

```env
# Server Configuration
PORT=5000

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/blog-app

# JWT Secret Key
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## Security Notes

⚠️ **Important:**
- Never commit your `.env` file to version control
- The `.env` file should be in `.gitignore`
- Use different values for development and production
- Generate a strong, random JWT_SECRET for production
- Keep your MongoDB credentials secure

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (if using local MongoDB)
- Check that the connection string is correct
- Verify network access (for MongoDB Atlas)
- Check firewall settings

### JWT Token Issues
- Ensure JWT_SECRET is set and not empty
- Use the same JWT_SECRET across all server instances
- Don't change JWT_SECRET while users have active sessions
