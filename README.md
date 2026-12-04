# AutoVault - Car Store API

## 1. Project Description

RESTful API for managing a car store, including user authentication, authorization, and car management.

## 2. Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## 3. Installation

```bash
git clone YOUR_REPOSITORY_URL
cd car_store_api
npm install
```

## 4. Environment Variables

Create a `.env` file in the root directory:

| Variable   | Description            | Example                         |
| ---------- | ---------------------- | ------------------------------- |
| URL        | MongoDB connection URL | mongodb://localhost:27017/v1111 |
| PORT       | Server port            | 4000                            |
| SECRET_KEY | JWT secret key         | YOUR_SECRET_KEY                 |

## 5. Running the Project

```bash
npm run dev
```

Server URL:
http://localhost:4000

## 6. API Routes

Document all API endpoints here.

For each endpoint include:

- HTTP Method
- URL
- Description
- Authentication requirement
- Required request body
- Expected response

## 7. Authentication

The API uses JWT authentication.
Protected routes require a Bearer Token.

## 8. Authorization

The system supports different user roles.
Admin-only routes require administrator privileges.
