# blog-api
# Blog API Project

A simple Blog REST API built using Node.js, Express.js, and MongoDB.

This project demonstrates:
- Schema Relationships
- CRUD Operations
- Query Filtering
- Basic Authorization Logic
- Clean Project Structure

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon

---

# Setup Instructions

## Clone the Repository

```bash
git clone https://github.com/your-username/blog-api.git
cd blog-api
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create a `.env` file in the root directory and add:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## Start the Server

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

Server will run on:

```
http://localhost:5000
```

---

# MongoDB Configuration

This project uses MongoDB with Mongoose.

Connection is handled inside the connector folder.

Example connection setup:

```javascript
mongoose.connect(process.env.MONGO_URI)
```

Make sure:

- MongoDB Atlas is configured
- Network access allows your IP
- Database user is created

---

# 📚 API Documentation

Base URL:

```
http://localhost:5000
```

---

## 🔐 Auth Routes

### ➤ Register User

POST `/api/auth/register`

Body:
```json
{
  "username": "testuser",
  "email": "test@gmail.com",
  "password": "123456"
}
```

---

### Login User

POST `/api/auth/login`

Body:
```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

---

## Blog Routes

### Create Blog

POST `/api/blogs`

Body:
```json
{
  "title": "My First Blog",
  "content": "This is blog content"
}
```

---

### Get All Blogs

GET `/api/blogs`

---

### Get Blog By ID

GET `/api/blogs/:id`

---

### Update Blog

PUT `/api/blogs/:id`

---

###  Delete Blog

DELETE `/api/blogs/:id`

---

#  Query Filtering

You can filter blogs using query parameters:

Example:

```
GET /api/blogs?author=testuser
```

---

# Basic Authorization Logic

- User must register
- User must login
- Protected routes check authentication before allowing access

---

# Project Structure

```
blog_project
│
├── models
├── controllers
├── routes
├── connector
├── server.js
├── package.json
├── .env
└── README.md
```

---

# Testing

API tested using:
- thunder
---

#  Author

Nikitha Narala

---

#  Submission Checklist


- GitHub Repository
- README
- MongoDB Connected
- API Working
- Postman Collection
- MongoDB Collection Screenshot