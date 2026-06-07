# Student Management System (REST API + CRUD)

A complete full-stack web application designed as a college-level mini project. This project implements a **Student Management Registry** using **Node.js, Express.js, MongoDB (Mongoose)** on the backend, and a responsive **HTML, CSS, and Vanilla JavaScript** dashboard on the frontend.

---

## 📋 Table of Contents
1. [Project Overview](#-project-overview)
2. [Key Features](#-key-features)
3. [Technology Stack](#-technology-stack)
4. [Project Directory Structure](#-project-directory-structure)
5. [Database Schema & Validations](#-database-schema--validations)
6. [API Endpoints Documentation](#-api-endpoints-documentation)
7. [Installation & Setup Guide](#-installation--setup-guide)
8. [API Testing with Postman](#-api-testing-with-postman)
9. [Aesthetics & UX Features](#-aesthetics--ux-features)
10. [Future Scope & Improvements](#-future-scope--improvements)

---

## 🔍 Project Overview
This project serves as a real-time student registry where administrators or teachers can manage student records. It utilizes a **RESTful API** architecture to perform Create, Read, Update, and Delete (CRUD) operations on student records stored in a MongoDB database. The frontend is hosted directly from the Express backend, offering a single-port, unified, out-of-the-box local deployment.

---

## 🌟 Key Features
- **Full CRUD Support**: Complete control to add, retrieve, update, and delete student data.
- **Strict Validations**: Multi-layer validations on both frontend and backend for email format, age limits, and character lengths.
- **Glassmorphism Theme**: UI features a premium dark gradient scheme with frosted-glass containers.
- **Real-Time Client Updates**: UI updates immediately upon database changes without forcing browser reloads.
- **Responsive Design**: Designed to fit desktop screens, tablets, and mobile devices seamlessly.
- **Client-Side Live Filtering**: Instantly search and filter records in the UI table by typing names, emails, or courses.
- **Custom Toast Messages**: Eye-catching popup notifications displaying operation statuses (Success / Warning / Error).

---

## 🛠️ Technology Stack
- **Frontend**: HTML5, Vanilla CSS3 (Custom Variables, Flexbox/Grid, Keyframe Animations), Vanilla JavaScript (ES6+, Fetch API).
- **Backend**: Node.js, Express.js framework.
- **Database**: MongoDB local server, connected via Mongoose Object Data Modeling (ODM).
- **Development Tooling**: `dotenv` (Environment Variables), `cors` (Cross-Origin Resource Sharing).
- **Testing Tools**: Postman.

---

## 📂 Project Directory Structure
```
student-management/
│
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection setup via Mongoose
│   ├── controllers/
│   │   └── studentController.js  # CRUD controller handlers
│   ├── models/
│   │   └── Student.js            # Mongoose Student Schema and Validations
│   ├── routes/
│   │   └── studentRoutes.js      # Express API route declarations
│   ├── .env                      # Environment Variables (Port & MongoDB URI)
│   ├── package.json              # Backend dependencies and scripts
│   └── server.js                 # Express Application Entry Point
│
├── frontend/
│   ├── index.html                # Main Dashboard Interface
│   ├── style.css                 # Dark Gradient/Glassmorphism Stylesheet
│   └── script.js                 # Frontend API calls and DOM Controller
│
├── postman_collection.json       # Preconfigured API Endpoint Tests
└── README.md                     # Project Report and Setup Instructions
```

---

## 💾 Database Schema & Validations
The application stores records in MongoDB under the `students` collection using the following Mongoose schema:

| Field Name | Data Type | Validation Rules | Description |
| :--- | :--- | :--- | :--- |
| `name` | String | Required, Minimum 3 characters | Student's full name |
| `email` | String | Required, Unique, Valid Email Format regex | Student's primary contact email |
| `age` | Number | Required, Must be greater than 0 | Student's age in years |
| `course` | String | Required, Cannot be empty | Course/Department enrolled in |
| `createdAt` | Date | Default: `Date.now` (Automatic) | Registration timestamp |

---

## 🔌 API Endpoints Documentation

All routes are prefixed with `/api`.

### 1. Fetch All Students
- **Endpoint**: `GET /api/students`
- **Description**: Returns all student records, sorted newest first.
- **Response (200 OK)**:
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "_id": "6475a89fb6a45c2cfca8b12f",
      "name": "Jane Smith",
      "email": "jane.smith@college.edu",
      "age": 21,
      "course": "Information Technology",
      "createdAt": "2026-06-06T09:00:00.000Z"
    }
  ]
}
```

### 2. Fetch Single Student by ID
- **Endpoint**: `GET /api/students/:id`
- **Description**: Retrieves details of a specific student by their MongoDB `_id`.
- **Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "_id": "6475a89fb6a45c2cfca8b12f",
    "name": "Jane Smith",
    "email": "jane.smith@college.edu",
    "age": 21,
    "course": "Information Technology"
  }
}
```

### 3. Create New Student
- **Endpoint**: `POST /api/students`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "name": "Sarah Jenkins",
  "email": "sarah.jenkins@college.edu",
  "age": 20,
  "course": "Artificial Intelligence"
}
```
- **Response (201 Created)**:
```json
{
  "success": true,
  "message": "Student added successfully!",
  "data": {
    "name": "Sarah Jenkins",
    "email": "sarah.jenkins@college.edu",
    "age": 20,
    "course": "Artificial Intelligence",
    "_id": "6475a8aab6a45c2cfca8b132",
    "createdAt": "2026-06-06T09:10:00.000Z"
  }
}
```

### 4. Update Student Details
- **Endpoint**: `PUT /api/students/:id`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "name": "Sarah J. Jenkins",
  "email": "sarah.jenkins@college.edu",
  "age": 21,
  "course": "Machine Learning & AI"
}
```
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "Student details updated successfully!",
  "data": { ... }
}
```

### 5. Delete Student Record
- **Endpoint**: `DELETE /api/students/:id`
- **Description**: Deletes a student from the database.
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "Student record deleted successfully!",
  "data": { ... }
}
```

---

## 🚀 Installation & Setup Guide

Follow these step-by-step instructions to run the project on your local machine:

### Prerequisites
1. **Node.js**: Install Node.js (LTS version recommended) from [nodejs.org](https://nodejs.org/).
2. **MongoDB**: Install MongoDB Community Server locally from [mongodb.com](https://www.mongodb.com/try/download/community) and ensure it runs in the background on port `27017`.

### Steps:
1. **Extract/Download** the project files into a folder (e.g., `Student Management`).
2. **Open Terminal** (Command Prompt / PowerShell / Git Bash) inside the `backend` folder:
   ```bash
   cd "C:\Users\Hp\OneDrive\Desktop\Student Management\backend"
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Configure Environment Variables** (Optional):
   A default `.env` file is provided in `backend/.env`. You can edit the PORT or MongoDB URI here if needed:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/student-management-db
   ```
5. **Start the server**:
   ```bash
   npm start
   ```
   *You should see terminal messages confirming successful database connection:*
   ```text
   Server is running on port 5000
   Access the application locally at: http://localhost:5000
   Connecting to MongoDB...
   MongoDB Connected successfully: 127.0.0.1
   ```
6. **Access Frontend Dashboard**:
   Open your browser and navigate to **`http://localhost:5000`**. The frontend dashboard will load, connect to your server, and you can start adding student records!

---

## 🧪 API Testing with Postman
A Postman collection is generated and included as `postman_collection.json` in the root folder.
1. Open **Postman**.
2. Click **Import** in the top left.
3. Select `postman_collection.json` from the root folder.
4. You will see a new folder named `Student Management CRUD API` containing the pre-configured endpoints.
5. Make sure your local server is running, then run **Fetch All Students** requests to verify.

---

## 🎨 Aesthetics & UX Features
- **Visual hierarchy**: Highlighted badges denote student courses; actions buttons have descriptive hover tooltips.
- **Loading Overlay**: While the Fetch requests interact with MongoDB, a spinning loader covers the table cards to prevent double-click actions.
- **Transitions**: Smooth scaling transitions on input fields, table rows, and submit actions offer a tactile experience.
- **Form States**: Transitioning from Create to Edit mode smoothly scrolls the window, changes header icons to a pencil icon, alters submit button labels, and displays a red cancel button.

---

## 🔮 Future Scope & Improvements
For future semesters or extensions, this project can be enhanced with:
1. **User Authentication**: Login and registration for administrators using JWT (JSON Web Tokens).
2. **Pagination**: Split long student records lists into multiple pages to optimize loading times.
3. **CSV Export**: Add a button to download the registered student list as an Excel/CSV file.
4. **File Upload**: Profile photo uploads for students using Multer and storage in Cloudinary.
