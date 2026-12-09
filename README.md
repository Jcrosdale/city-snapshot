Project: CityFinder

Live URLs:
Frontend: https://city-snapshot-frontend.onrender.com
Backend: https://city-snapshot-backend.onrender.com

Project Description:
CityFinder is a city research application that allows users to explore cities and organize their research. Users can browse city data, create personal research projects, save cities to projects, and manage research tasks.

Project Instructions:
Backend -
cd backend
npm install (Install dependencies)
npm run dev (Start the backend)

Frontend -
cd frontend
npm install (Install dependencies)
npm run dev (Start the frontend)


List of API endpoints:
- GET    | /api/cities          | Retrieve all cities
- GET    | /api/cities/:cityId  | Retrieve one city
- POST   | /register            | Register an account
- POST   | /login               | Authenticate a user
- POST   | /projects            | Create a project
- GET    | /projects            | Retrieve user's projects
- GET    | /projects/:projectId | Retrieve one project
- PUT    | /projects/:projectId | Update a project
- DELETE | /projects/:projectId | Delete a project
