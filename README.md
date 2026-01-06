# Project Feedback & Appraisal Support System

A demo-level full-stack application for evidence-based, continuous employee feedback.

## Prerequisites
- Java 17+
- Node.js 16+
- MySQL (root/root)
- Maven 3.8+ (for Backend)

## Setup & Run

### 1. Database Setup
Create a MySQL database named `feedback_db` (or it will be auto-created):
```sql
CREATE DATABASE IF NOT EXISTS feedback_db;
```
Check `backend/src/main/resources/application.properties` if you need to change username/password (default: postgres/password).

### 2. Backend (Spring Boot)
Navigate to the `backend` folder and run:
```bash
./mvnw spring-boot:run
```
*The application will automatically create tables and seed demo users on the first run.*

### 3. Frontend (React)
Navigate to the `frontend` folder and run:
```bash
npm install
npm run dev
```
Access the application at `http://localhost:5173`.

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **HR Admin** | `admin@example.com` | `password` |
| **Project Manager** | `alice@example.com` | `password` |
| **Employee** | `bob@example.com` | `password` |

## Key Features
- **HR**: Manage projects and assign managers.
- **PM**: Provide specific, qualitative feedback (Strengths, Improvements) per project.
- **Employee**: View feedback timeline and add self-reflections.
