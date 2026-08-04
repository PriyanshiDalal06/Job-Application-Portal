# Backend Job Portal & Application API
# Job Application Portal API

## 🌐 Live API URL
`https://job-application-portal-1c13.onrender.com`

A RESTful backend service built with **Node.js**, **Express**, and **MongoDB**. This API handles user authentication, job posting management, and resume submissions using **Multer**.

---

## Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (via Mongoose ODM)
* **Authentication:** JSON Web Tokens (JWT) & bcrypt
* **File Processing:** Multer (for `multipart/form-data` uploads)
* **API Testing:** Postman

---

## Project Structure

```text
├── .env.example
├── .gitignore
├── README.md
├── app.js
├── middleware/
├── models/
├── package.json
├── package-lock.json
├── postman/
├── routes/
└── uploads/
```

## Setup and Installation Instructions
1.Prerequisites
=>Node.js (v16 or higher)
=>MongoDB(MongoDB Atlas Cluster)
=>Git

2.Clone the repository
git clone https://github.com/PriyanshiDalal06/Job-Application-Portal.git
cd Job-Application-Portal

3.Install Dependencies
npm install

4.Environment Configuration
=> Create .env file in root directory by copying the sample environment file
cp .env.example .env
=>Open the newly created .env file and fill in your environment variables

5.Start the server
npm run dev

## API Documentation
1. Authentication Routes
POST /api/auth/register
Registers a new user account.

Headers: Content-Type: application/json
Request Body:
```json
{
  "name": "Alex Johnson",
  "email": "alex@example.com",
  "password": "Password123!"
}
Response (201 Created):
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkXVCJ9..."
}

POST /api/auth/login
Authenticates a user and returns a JWT token.

Headers: Content-Type: application/json

Request Body:
```json
{
  "email": "alex@example.com",
  "password": "Password123!"
}
Response (200 OK):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkXVCJ9...",
  "user": {
    "id": "60d5ec49f1a2c82d88c2e1a0",
    "name": "Alex Johnson",
    "email": "alex@example.com"
  }
}
2. Job Listing Routes
GET /api/jobs
Fetches all available job listings.

Headers: None

Response (200 OK):
```json
[
  {
    "_id": "6a70c710db655c471979cb47",
    "title": "Backend Node.js Developer",
    "company": "Tech Corp",
    "location": "Remote",
    "description": "Building RESTful microservices using Node.js and Express.",
    "salary": "$80,000 - $100,000",
    "createdAt": "2026-04-10T12:00:00.000Z"
  }
]
POST /api/jobs
Creates a new job posting (Protected Route).

Headers:

Content-Type: application/json

Authorization: Bearer <YOUR_JWT_TOKEN>

Request Body:
```json
{
  "title": "Backend Node.js Developer",
  "company": "Tech Corp",
  "location": "Remote",
  "description": "Building RESTful microservices using Node.js and Express.",
  "salary": "$80,000 - $100,000"
}
Response (201 Created):
```json
{
  "success": true,
  "message": "Job created successfully",
  "job": {
    "_id": "6a70c710db655c471979cb47",
    "title": "Backend Node.js Developer",
    "company": "Tech Corp",
    "location": "Remote",
    "description": "Building RESTful microservices using Node.js and Express.",
    "salary": "$80,000 - $100,000",
    "createdAt": "2026-04-10T12:00:00.000Z"
  }
}
3. Job Application Routes
POST /api/applications/apply
Submits a job application along with a resume document (PDF/Word). (Protected Route).

Headers:

Content-Type: multipart/form-data

Authorization: Bearer <YOUR_JWT_TOKEN>

Form-Data Body:
Key        Type       Value
jobID      Text       <YOUR_ID_VALUE>
resume     File       [Select PDF/DOC File]
Response (201 Created):
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "application": {
    "_id": "60d5ec49f1a2c82d88c2e1b1",
    "jobId": "6a70c710db655c471979cb47",
    "applicantId": "60d5ec49f1a2c82d88c2e1a0",
    "resumePath": "uploads/1712345678901-resume.pdf",
    "submittedAt": "2026-04-10T12:30:00.000Z"
  }
}
GET /api/applications/my-applications
"View submitted applications" Endpoint
#### `GET /api/applications/my-applications`
Retrieve all applications submitted by the logged-in user *(Protected Route)*.

* **Headers:** `Authorization: Bearer <YOUR_JWT_TOKEN>`
* **Response (200 OK):**
  ```json
  [
    {
      "_id": "60d5ec49f1a2c82d88c2e1b1",
      "jobId": {
        "_id": "6a70c710db655c471979cb47",
        "title": "Backend Node.js Developer",
        "company": "Tech Corp"
      },
      "resumePath": "uploads/1712345678901-resume.pdf",
      "submittedAt": "2026-04-10T12:30:00.000Z"
    }
  ]

## Postman Collection
A pre-configured Postman Collection is provided inside the project:

Locate the JSON file inside the ./postman/ directory.

Open Postman, click Import, and select the .json file.

Configure your Bearer Token in the Authorization tab to test protected endpoints.

