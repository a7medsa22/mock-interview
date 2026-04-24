# Task Management API (Mock Task)

This is a comprehensive Task Management REST API built with **NestJS**. It was developed as part of a mock technical assessment to demonstrate proficiency in backend architecture, security, and database management.

> **Note:** This project was originally authored using personal knowledge and standard documentation to showcase core backend engineering skills.

## 🚀 Features

- **User Authentication:** Secure registration and login using JWT (JSON Web Tokens).
- **Task CRUD:** Full Create, Read, Update, and Delete operations for tasks.
- **Resource Ownership:** Strictly enforced task ownership (users can only manage their own tasks).
- **Validation:** Robust input validation using `class-validator` and `class-transformer`.
- **API Documentation:** Integrated Swagger UI for easy endpoint testing.
- **Database:** Persistence layer using TypeORM and MySQL.
- **Advanced Pagination:** Efficient data retrieval with numeric-safe limit and offset controls.

## 🛠️ Tech Stack

- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** MySQL
- **ORM:** TypeORM
- **Auth:** Passport.js + JWT
- **Docs:** Swagger/OpenAPI

## 📦 Installation & Setup

1. **Clone the repository**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment:**
   Create a `.env` file in the root directory and configure your database credentials:
   ```env
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=task_db
   JWT_SECRET=your_secret_key
   ```
4. **Run the application:**
   ```bash
   npm run start:dev
   ```

## 📖 API Documentation

Once the application is running, you can access the Swagger documentation at:
`http://localhost:3000/api`

## 🛡️ Key Security Implementations

- **IDOR Protection:** All task-related operations derive the `userId` from the authenticated session, preventing unauthorized cross-user access.
- **Account Protection:** Login flows handle invalid users gracefully without exposing account existence details.
- **Password Hashing:** All user passwords are salted and hashed using `bcrypt` before storage.