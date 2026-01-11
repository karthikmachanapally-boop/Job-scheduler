# Job Scheduler Application

## Overview
This project is a simple Job Scheduler application built as part of an assignment.
It allows users to create jobs, store them in a database, and execute them based on a scheduled time.
The backend handles job execution and status updates, while the frontend provides a basic interface.

## Tech Stack

Backend:
- Node.js
- Express.js
- MySQL
- Axios

Frontend:
- HTML
- CSS
- JavaScript

## Project Structure

/frontend
- index.html

/backend
- index.js
- db.js
- package.json

README.md

## Setup Instructions

1. Clone the repository
git clone https://github.com/karthikmachanapally-boop/job-scheduler.git

2. Backend setup
cd backend
npm install
node index.js

3. Database setup
Create a MySQL database and update credentials in db.js

## Job Flow

1. User creates a job from frontend or API
2. Job is stored in database
3. Scheduler checks execution time
4. Job runs at scheduled time
5. Job status is updated

## API Endpoints

POST /jobs – Create a job  
GET /jobs – Fetch all jobs  
PUT /jobs/:id – Update job  
DELETE /jobs/:id – Delete job  

## Webhook Explanation
When a job status changes, the backend can trigger a webhook to notify an external service.
This helps in tracking job completion or failure in real time.

## AI Usage

AI tools were used for:
- Understanding requirements
- Backend logic guidance
- Debugging
- Documentation

## Author
Machanapally Karthik Goud
