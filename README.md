<h1>CityFinder</h1><br>

CityFinder is a full-stack web application designed to help users research and compare cities in one place. Rather than searching across multiple websites and sources, users can explore city information and evaluate factors that may influence where they choose to live.

**Live site:** https://github.com/Jcrosdale/city-snapshot Backend: https://city-snapshot-backend.onrender.com
Render: https://city-snapshot-frontend.onrender.com

<h2>Features</h2><br>
<ul>
  <li>City Discovery: Browse available cities and explore their information.</li>
  <li>City Research: View information relevant to evaluating a potential place to live.</li>
  <li>City Comparison: Organize city research to make it easier to evaluate different locations.</li>
  <li>Dynamic Data: Retrieve and manage city information through backend API endpoints.</li>
</ul>

<h2>Tech Stack</h2><br>

| Part | Tools |
| --- | --- |
| Frontend | React, JavaScript |
| Backend | Node.js, Express 5, Mongoose, JSON Web Tokens, bcrypt |
| Database | MongoDB Atlas |
| Hosting | Render |

<h2>Running Locally</h2><br>
Backend -
cd backend
npm install (Install dependencies)
npm run dev (Start the backend)

Frontend -
cd frontend
npm install (Install dependencies)
npm run dev (Start the frontend)

<h2>API</h2><br>

| Method | Endpoint | Description |
| --- | --- | --- |
| GET    | /api/cities          | Retrieve all cities |
| GET    | /api/cities/:cityId  | Retrieve one city |
| POST   | /register            | Register an account |
| POST   | /login               | Authenticate a user |
| POST   | /projects            | Create a project |
| GET    | /projects            | Retrieve user's projects |
| GET    | /projects/:projectId | Retrieve one project |
| PUT    | /projects/:projectId | Update a project |
| DELETE | /projects/:projectId | Delete a project |
