# Job Scheduler Application

## Tech Stack
- Backend: Node.js, Express.js
- Database: MySQL
- Frontend: HTML, CSS, JavaScript
- API Testing: Thunder Client

## Project Description
This project is a Job Scheduler application that allows users to create jobs, view jobs, run jobs, and update job status. Jobs are stored in a MySQL database and processed asynchronously. Once a job is completed, a webhook is triggered to notify an external service.

## Features
- Create a job
- Fetch all jobs
- Run a job (simulate background processing)
- Update job status (pending → running → completed)
- Webhook notification on job completion

## API Endpoints

### Create Job
POST /jobs

### Get All Jobs
GET /jobs

### Run Job
POST /run-job/:id

## How to Run the Project

### Backend
```bash
cd backend
npm install
node index.js
