# 🚀 Quick Start Guide - LMS

This guide will help you get the LMS up and running in under 5 minutes.

## Prerequisites

Before you begin, ensure you have:
- **Node.js** >= 18.0.0 ([Download](https://nodejs.org/))
- **MySQL** >= 8.0 ([Download](https://dev.mysql.com/downloads/))
- **npm** (comes with Node.js)

## Step-by-Step Setup

### Step 1: Database Setup (2 minutes)

1. **Start MySQL Server**
   ```bash
   # Windows
   net start MySQL80
   
   # macOS
   mysql.server start
   
   # Linux
   sudo systemctl start mysql
   ```

2. **Create Database and Import Schema**
   ```bash
   # Method 1: Using command line
   mysql -u root -p < database/schema.sql
   
   # Method 2: Using MySQL Workbench or phpMyAdmin
   # - Open your MySQL client
   # - Run the contents of database/schema.sql
   ```

3. **Verify Database Created**
   ```sql
   SHOW DATABASES LIKE 'lms_db';
   USE lms_db;
   SHOW TABLES;
   ```

### Step 2: Backend Setup (1 minute)

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Install Dependencies** (already done)
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   
   The `.env` file is already created. Update if needed:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=lms_db
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   ```

4. **Start Backend Server**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   ╔════════════════════════════════════════════╗
   ║     🎓 LMS Backend Server Running          ║
   ╠════════════════════════════════════════════╣
   ║  Port: 5000                               
   ║  Environment: development                 
   ║  CORS: http://localhost:3000              
   ╚════════════════════════════════════════════╝
   ```

### Step 3: Frontend Setup (1 minute)

1. **Open New Terminal** (keep backend running)

2. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

3. **Install Dependencies** (if not already done)
   ```bash
   npm install
   ```

4. **Configure Environment Variables**
   
   The `.env.local` file is already created:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

5. **Start Frontend Server**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   ✓ Ready in 2.5s
   ○ Local: http://localhost:3000
   ```

### Step 4: Test the Application (1 minute)

1. **Open Browser**
   ```
   http://localhost:3000
   ```

2. **Create an Account**
   - Click "Get Started"
   - Fill in registration form
   - Submit

3. **Browse Courses**
   - You should see sample courses from the database

4. **Watch Videos**
   - Click on a course
   - Select a video
   - Video player will load with YouTube embed

## Troubleshooting

### Backend Won't Start

**Error: Database connection failed**
```bash
# Check MySQL is running
mysql -u root -p

# Verify database exists
SHOW DATABASES LIKE 'lms_db';
```

**Error: Port 5000 already in use**
```bash
# Change PORT in backend/.env
PORT=5001
```

### Frontend Won't Start

**Error: Port 3000 already in use**
```bash
# Use different port
npm run dev -- -p 3001
```

**Error: API not reachable**
- Verify backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in frontend/.env.local

### Database Issues

**Reset Database**
```sql
DROP DATABASE IF EXISTS lms_db;
CREATE DATABASE lms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Then re-import schema:
```bash
mysql -u root -p < database/schema.sql
```

## Default Test Data

The schema includes sample data:

**Subjects:**
- Introduction to Programming
- Web Development Bootcamp

**Videos:**
- Welcome to Programming
- Setting Up Your Environment
- Variables and Data Types
- HTML Fundamentals
- JavaScript Introduction

All videos use the same YouTube URL as placeholder. Replace with actual educational content URLs.

## Next Steps

### Customize Content

1. **Add Real Courses**
   - Insert into subjects table
   - Add sections
   - Add videos with real YouTube URLs

2. **Update Branding**
   - Change app title in `frontend/app/layout.tsx`
   - Update colors in `frontend/tailwind.config.js`
   - Modify homepage in `frontend/app/page.tsx`

### Production Deployment

See README.md for deployment instructions to:
- Vercel (Frontend)
- Render/Railway (Backend)
- Any MySQL hosting service

## Project Structure Summary

```
lms/
├── backend/           # Express.js API server
│   ├── src/
│   │   ├── controllers/   # Business logic
│   │   ├── models/        # Database models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth, validation
│   │   ├── utils/         # JWT helpers
│   │   └── config/        # Database config
│   └── .env              # Environment variables
├── frontend/          # Next.js application
│   ├── app/           # Pages (App Router)
│   ├── contexts/      # React contexts
│   ├── lib/           # API client
│   └── .env.local     # Environment variables
└── database/          # SQL schema
    └── schema.sql     # Database structure
```

## Available Scripts

### Backend
```bash
npm run dev      # Development with auto-reload
npm start        # Production server
npm run lint     # Check code quality
```

### Frontend
```bash
npm run dev      # Development server
npm run build    # Build for production
npm start        # Production server
npm run lint     # Check code quality
```

## Support

If you encounter any issues:
1. Check error messages in browser console
2. Check backend terminal for API errors
3. Verify all environment variables are correct
4. Ensure MySQL is running and accessible

## Success Checklist

- ✅ MySQL running
- ✅ Database `lms_db` created
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:3000
- ✅ Can register new account
- ✅ Can see courses list
- ✅ Can access video player

Congratulations! 🎉 Your LMS is ready to use!
