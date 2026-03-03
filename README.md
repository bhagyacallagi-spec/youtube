# 🎓 Learning Management System (LMS)

A production-ready, full-stack Learning Management System built with Next.js 14, Node.js/Express, and MySQL.

## Features

### Authentication & Security
- ✅ User registration and login
- ✅ JWT-based authentication (Access token: 15 min, Refresh token: 30 days)
- ✅ HTTP-only cookies for refresh tokens
- ✅ Token revocation support
- ✅ Password hashing with bcrypt

### Learning Flow
- 📚 Course/subject enrollment
- 🎥 Sequential video unlocking
- ⏸️ Auto-save video progress
- ✅ Video completion tracking
- 🔒 Backend-enforced content locking

### Frontend (Next.js 14)
- Modern App Router architecture
- TypeScript for type safety
- Tailwind CSS for styling
- Responsive design
- Protected routes
- Real-time progress tracking

### Backend (Node.js + Express)
- RESTful API architecture
- MySQL normalized database
- CORS enabled
- Rate limiting
- Helmet security headers
- Error handling middleware

## Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context for state management

**Backend:**
- Node.js
- Express.js
- MySQL (with mysql2)
- JWT for authentication
- bcrypt for password hashing

## Project Structure

```
lms/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── subjectController.js
│   │   │   ├── videoController.js
│   │   │   └── progressController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── validate.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Subject.js
│   │   │   ├── Video.js
│   │   │   ├── Enrollment.js
│   │   │   └── VideoProgress.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── subjectRoutes.js
│   │   │   └── progressRoutes.js
│   │   ├── utils/
│   │   │   └── jwt.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── login/
│   │   ├── register/
│   │   ├── subjects/[id]/
│   │   ├── videos/[id]/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── lib/
│   │   └── api.ts
│   └── package.json
└── database/
    └── schema.sql
```

## Setup Instructions

### Prerequisites

- Node.js >= 18.0.0
- MySQL >= 8.0
- npm or yarn

### 1. Database Setup

```bash
# Import the database schema
mysql -u root -p < database/schema.sql
```

Or manually run the SQL in `database/schema.sql` in your MySQL client.

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env and configure your database credentials
nano .env
```

Update the following in `.env`:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=lms_db
DB_USER=root
DB_PASSWORD=your_password_here
```

Start the backend server:
```bash
# Development
npm run dev

# Production
npm start
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.local.example .env.local
```

Update `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user (requires auth)
- `GET /api/auth/profile` - Get user profile (requires auth)

### Subjects
- `GET /api/subjects` - Get all published subjects
- `GET /api/subjects/:id/tree` - Get subject with sections and videos
- `POST /api/subjects/:id/enroll` - Enroll in a subject (requires auth)

### Videos
- `GET /api/videos/:id` - Get video by ID with unlock status (requires auth)
- `GET /api/videos/section/:sectionId` - Get all videos in a section

### Progress
- `POST /api/progress/update` - Update video progress (requires auth)
- `POST /api/progress/complete/:videoId` - Mark video as complete (requires auth)
- `GET /api/progress/subject/:subjectId` - Get user's progress for a subject

## Key Features Explained

### Sequential Video Unlocking

Videos are unlocked sequentially. Users must complete the previous video to unlock the next one:

- Backend enforces this rule in `Video.isVideoUnlocked()`
- Frontend shows locked videos with a message
- Users cannot access locked video content

### Auto-Save Progress

The video player automatically saves watch position:
- Saves every 30 seconds while watching
- Restores position when reopening video
- Marks video as complete when finished

### Token System

Two-token authentication system:
- **Access Token**: Short-lived (15 minutes), used for API requests
- **Refresh Token**: Long-lived (30 days), stored in HTTP-only cookie
- Automatic token refresh on expiration
- Token revocation on logout

## Deployment

### Backend (Render/Railway/Heroku)

1. Set up MySQL database
2. Import schema.sql
3. Set environment variables
4. Deploy backend code
5. Update FRONTEND_URL in backend .env

### Frontend (Vercel)

1. Connect GitHub repository
2. Set environment variable: `NEXT_PUBLIC_API_URL`
3. Deploy

## Security Considerations

- ✅ HTTPS in production (automatic on Vercel/Render)
- ✅ HTTP-only cookies prevent XSS attacks
- ✅ CORS configured for specific origins
- ✅ Rate limiting prevents brute force
- ✅ Password hashing with bcrypt
- ✅ SQL injection prevention via parameterized queries
- ✅ Input validation with express-validator

## Development Commands

### Backend
```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
npm run lint     # Run ESLint
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Troubleshooting

### Database Connection Issues
- Verify MySQL is running: `mysql --version`
- Check credentials in `.env`
- Ensure database exists: `SHOW DATABASES;`

### CORS Errors
- Verify FRONTEND_URL in backend .env matches your frontend URL
- Check CORS configuration in `server.js`

### Token Issues
- Clear browser cookies
- Check JWT secrets match in .env
- Verify token expiration times

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, please create an issue in the repository.

---

Built with ❤️ using Next.js and Node.js
