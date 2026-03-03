# 📚 API Documentation

Complete API reference for the LMS backend.

## Base URL

```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication

Most endpoints require authentication using JWT tokens.

### Token Format
- **Access Token**: Short-lived (15 minutes)
- **Refresh Token**: Long-lived (30 days, stored in HTTP-only cookie)

### Authorization Header
```
Authorization: Bearer <access_token>
```

---

## Authentication Endpoints

### POST /auth/register

Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- `400` - Email already registered

---

### POST /auth/login

Login to existing account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- `401` - Invalid credentials

---

### POST /auth/refresh

Refresh access token using refresh token from cookie.

**Headers:**
- Cookie automatically sent with request

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- `401` - Invalid or expired refresh token

---

### POST /auth/logout

Logout and revoke refresh token.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "message": "Logout successful"
}
```

---

### GET /auth/profile

Get current user profile information.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## Subjects Endpoints

### GET /subjects

Get all published subjects.

**Optional Auth:** Yes (adds enrollment info if logged in)

**Response (200):**
```json
{
  "subjects": [
    {
      "id": 1,
      "title": "Introduction to Programming",
      "slug": "intro-to-programming",
      "description": "Learn programming fundamentals",
      "is_published": true,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### GET /subjects/:id/tree

Get subject details with complete structure (sections and videos).

**Path Parameters:**
- `id` - Subject ID

**Optional Auth:** Yes (adds enrollment and progress info)

**Response (200):**
```json
{
  "subject": {
    "id": 1,
    "title": "Introduction to Programming",
    "slug": "intro-to-programming",
    "description": "Learn programming fundamentals",
    "is_published": true,
    "enrollment_count": 150,
    "sections": [
      {
        "id": 1,
        "title": "Getting Started",
        "order_index": 1,
        "videos": [
          {
            "id": 1,
            "title": "Welcome to Programming",
            "description": "Introduction video",
            "youtube_url": "https://youtube.com/watch?v=...",
            "order_index": 1,
            "duration_seconds": 300,
            "is_completed": false,
            "last_position": 0
          }
        ]
      }
    ],
    "isEnrolled": true,
    "progress": {
      "total_videos": 10,
      "completed_videos": 3,
      "avg_position": 150
    }
  }
}
```

**Errors:**
- `404` - Subject not found

---

### POST /subjects/:id/enroll

Enroll in a subject.

**Path Parameters:**
- `id` - Subject ID

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "message": "Successfully enrolled in subject"
}
```

**Errors:**
- `404` - Subject not found
- `400` - Already enrolled

---

## Video Endpoints

### GET /videos/:id

Get video by ID with unlock status.

**Path Parameters:**
- `id` - Video ID

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "video": {
    "id": 1,
    "title": "Welcome to Programming",
    "description": "Introduction video",
    "youtube_url": "https://youtube.com/watch?v=...",
    "section_title": "Getting Started",
    "subject_id": 1,
    "duration_seconds": 300,
    "isUnlocked": true,
    "isCompleted": false,
    "lastPosition": 0,
    "previousVideoId": null,
    "previousVideoTitle": null,
    "nextVideoId": 2,
    "nextVideoTitle": "Setting Up Your Environment"
  }
}
```

**Errors:**
- `404` - Video not found

---

### GET /videos/section/:sectionId

Get all videos in a section.

**Path Parameters:**
- `sectionId` - Section ID

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "videos": [
    {
      "id": 1,
      "title": "Welcome to Programming",
      "description": "Introduction video",
      "youtube_url": "https://youtube.com/watch?v=...",
      "order_index": 1,
      "duration_seconds": 300,
      "isUnlocked": true,
      "isCompleted": false,
      "lastPosition": 0
    }
  ]
}
```

---

## Progress Endpoints

### POST /progress/update

Update video watch progress (auto-saved every 30 seconds).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "videoId": 1,
  "position": 120
}
```

**Response (200):**
```json
{
  "message": "Progress updated successfully"
}
```

**Errors:**
- `404` - Video not found

---

### POST /progress/complete/:videoId

Mark a video as completed.

**Path Parameters:**
- `videoId` - Video ID

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "message": "Video marked as complete"
}
```

**Errors:**
- `404` - Video not found

---

### GET /progress/subject/:subjectId

Get user's progress for a specific subject.

**Path Parameters:**
- `subjectId` - Subject ID

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "progress": [
    {
      "video_id": 1,
      "title": "Welcome to Programming",
      "last_position_seconds": 300,
      "is_completed": true,
      "completed_at": "2024-01-15T10:30:00.000Z"
    },
    {
      "video_id": 2,
      "title": "Setting Up Your Environment",
      "last_position_seconds": 120,
      "is_completed": false,
      "completed_at": null
    }
  ]
}
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid credentials)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

- **Limit:** 100 requests per 15 minutes per IP
- **Headers:**
  - `X-RateLimit-Limit`: 100
  - `X-RateLimit-Remaining`: 99
  - `X-RateLimit-Reset`: Unix timestamp

**Rate Limit Exceeded Response (429):**
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

---

## CORS Configuration

**Allowed Origins:**
- Development: `http://localhost:3000`
- Production: Configured via `FRONTEND_URL` environment variable

**Allowed Methods:**
- GET, POST, PUT, DELETE, PATCH, OPTIONS

**Allowed Headers:**
- Content-Type, Authorization

**Credentials:** Enabled (for cookies)

---

## Best Practices

### Client-Side Usage

```javascript
// Example API call with auth
const response = await fetch('http://localhost:5000/api/subjects', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/json'
  },
  credentials: 'include' // For cookies
});

if (response.status === 401) {
  // Token expired, refresh it
  const refreshed = await refreshToken();
  if (refreshed) {
    // Retry original request
  } else {
    // Redirect to login
  }
}
```

### Error Handling

```javascript
try {
  const data = await api.getSubjects();
  console.log(data.subjects);
} catch (error) {
  if (error.message === 'Unauthorized') {
    // Handle auth error
  } else if (error.message === 'Not Found') {
    // Handle 404
  } else {
    // Generic error
  }
}
```

---

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Subjects (with auth)
```bash
curl -X GET http://localhost:5000/api/subjects \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Get Subject Tree
```bash
curl -X GET http://localhost:5000/api/subjects/1/tree \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## Webhooks (Future Feature)

Currently not implemented. Future additions may include:
- Course completion webhooks
- Enrollment notifications
- Progress tracking events

---

## Support

For API issues or questions:
1. Check error messages carefully
2. Verify authentication tokens
3. Ensure proper request format
4. Review this documentation

API Version: 1.0
Last Updated: 2024
