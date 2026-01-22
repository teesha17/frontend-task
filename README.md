# BlogIt - Full Stack Blogging Application

A modern, full-stack blogging application built with React and Node.js, featuring user authentication, blog creation, editing, and management.

## 🚀 Features

### Authentication & User Management
- User registration and login
- JWT-based authentication
- Protected routes
- User profile management
- Secure password hashing with bcrypt

### Blog Management
- **Home Page**: View all blogs from all users
- **My Blogs**: Manage your own blog posts
  - Create new blog posts
  - Edit existing blogs
  - Delete blogs
  - View blog details
- Rich blog content with categories, descriptions, and cover images
- Line break support in blog content

### User Interface
- Modern, responsive design with Tailwind CSS
- Clean and intuitive navigation
- Real-time updates with React Query
- Loading states and error handling
- Protected route system

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Query (TanStack Query)** - Data fetching and caching
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
frontend-task/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── api/             # API service functions
│   │   ├── components/     # React components
│   │   │   ├── ui/         # Reusable UI components
│   │   │   └── ...
│   │   ├── contexts/       # React contexts (Auth)
│   │   ├── pages/          # Page components
│   │   │   ├── Home.jsx    # All blogs page
│   │   │   ├── MyBlogs.jsx # User's blogs page
│   │   │   ├── Profile.jsx # User profile page
│   │   │   ├── Login.jsx   # Login page
│   │   │   └── Register.jsx # Registration page
│   │   └── ...
│   └── package.json
│
├── backend/                 # Node.js backend API
│   ├── config/             # Configuration files
│   │   └── db.js          # Database connection
│   ├── controllers/        # Route controllers
│   │   ├── authController.js
│   │   ├── blogController.js
│   │   └── profileController.js
│   ├── middleware/         # Express middleware
│   │   └── authMiddleware.js
│   ├── models/            # Mongoose models
│   │   ├── User.js
│   │   └── Blog.js
│   ├── routes/            # API routes
│   │   ├── authRoutes.js
│   │   ├── blogRoutes.js
│   │   └── profileRoutes.js
│   ├── index.js           # Server entry point
│   ├── env.example        # Example environment variables
│   ├── API_DOCUMENTATION.md # API documentation
│   └── ENV_SETUP.md       # Environment setup guide
│
└── README.md              # This file
```

## 🚦 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend-task
   ```

2. **Set up the Backend**

   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file:
   ```bash
   cp env.example .env
   ```

   Edit `.env` with your configuration:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/blog-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

   For detailed environment setup, see [backend/ENV_SETUP.md](backend/ENV_SETUP.md)

3. **Set up the Frontend**

   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start MongoDB** (if using local MongoDB)
   ```bash
   # On Windows (if installed as service, it may already be running)
   # On macOS/Linux
   mongod
   ```

2. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

3. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📚 API Documentation

Comprehensive API documentation is available in [backend/API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md)

### Quick API Reference

**Base URL:** `http://localhost:5000/api`

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

#### Blogs
- `GET /api/blogs` - Get all blogs (public)
- `GET /api/blogs/:id` - Get blog by ID (public)
- `GET /api/blogs/my` - Get user's blogs (protected)
- `POST /api/blogs` - Create blog (protected)
- `PUT /api/blogs/:id` - Update blog (protected)
- `DELETE /api/blogs/:id` - Delete blog (protected)

#### Profile
- `GET /api/profile` - Get user profile (protected)
- `PUT /api/profile` - Update user profile (protected)

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. Register a new account or login
2. Receive a JWT token
3. Include the token in the `Authorization` header for protected routes:
   ```
   Authorization: Bearer <your-jwt-token>
   ```
4. Tokens are valid for 7 days

## 🎯 Usage Guide

### For New Users

1. **Register**: Click "Sign Up" and create an account
2. **Login**: Use your credentials to log in
3. **Explore**: Visit "Home" to see all blogs
4. **Create**: Go to "My Blogs" to create your first blog
5. **Manage**: Edit or delete your blogs from "My Blogs"
6. **Profile**: Update your profile information from "Profile"

### Creating a Blog

1. Navigate to "My Blogs" or "Home"
2. Click "Create a Blog" button
3. Fill in the form:
   - Title (required)
   - Categories (comma-separated)
   - Cover Image URL (optional)
   - Description (optional)
   - Content (required)
4. Click "Publish Blog"

### Editing a Blog

1. Go to "My Blogs"
2. Click the "Edit" button on any of your blogs
3. Modify the fields
4. Click "Update Blog"

## 🧪 Development

### Frontend Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend Scripts
```bash
npm run dev      # Start development server with nodemon
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Input validation
- Secure environment variable management

## 📝 Environment Variables

See [backend/ENV_SETUP.md](backend/ENV_SETUP.md) for detailed environment variable documentation.

Required variables:
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check your `MONGO_URI` in `.env`
- Verify network access for MongoDB Atlas

### Authentication Issues
- Ensure `JWT_SECRET` is set in `.env`
- Check token expiration (7 days)
- Verify token is included in Authorization header

### CORS Issues
- Backend CORS is configured to allow frontend origin
- Check if frontend URL matches backend CORS settings


## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ using React and Node.js**
