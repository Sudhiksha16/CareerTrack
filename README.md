# CareerTrack – Job Application Manager

A MERN stack web application that helps students and job seekers organize, manage, and track their job applications in one place.

## Overview

CareerTrack provides a centralized dashboard to monitor job application progress, manage application details, and track recruitment stages.

## Features

- **Dashboard:** View total applications and status-wise statistics.
- **Application Management:** Add, view, edit, and delete job applications.
- **Search:** Find applications by company name or job role.
- **Status Filtering:** Filter applications by recruitment status.
- **Visual Analytics:** View application status distribution through a pie chart.
- **Recent Applications:** View recently added applications.

## Screenshots

### Dashboard
![CareerTrack Dashboard](screenshots/dashboard.png)

### Applications Management
![Applications Page](screenshots/applications.png)

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Axios, REST API |
| Routing | React Router |
| Charts | Recharts |
| Version Control | Git, GitHub |

## Project Structure

```text
CareerTrack/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── LICENSE
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sudhiksha16/CareerTrack.git
cd CareerTrack
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/applications/stats` | Get dashboard statistics |

## Application Statuses

- Applied
- Assessment
- Interview
- Offer
- Rejected

## Future Enhancements

- User authentication and authorization
- Interview reminders and notifications
- Advanced analytics and reports
- Cloud deployment


## AI Development Experience – Code0

Code0 VS Code Extension was used throughout the development of CareerTrack to assist with application understanding, code reviews, debugging, and testing.

### Activity 1: Project Architecture Review

- **Code0 Assistance:** Reviewed the MERN project architecture and explained the responsibilities of frontend, backend, routes, controllers, models, and database configuration.
- **Independent Verification:** Verified the project folder structure, module imports, and frontend-backend integration.
- **Outcome:** Established a structured and maintainable project architecture.

### Activity 2: MongoDB Model Review

- **Code0 Assistance:** Reviewed the Mongoose Application model, including field types, required fields, enum values, default values, and timestamps.
- **Independent Verification:** Tested application creation and verified that records were stored in MongoDB.
- **Outcome:** Confirmed the model structure and identified possible validation improvements.

### Activity 3: Backend API Code Review

- **Code0 Assistance:** Reviewed REST API endpoints, CRUD operations, search, status filtering, dashboard statistics, and error handling.
- **Independent Verification:** Tested API requests, CRUD operations, invalid inputs, and database operations using Postman.
- **Outcome:** Identified improvements related to query validation, pagination, authentication, and error handling.

### Activity 4: React Frontend Code Review

- **Code0 Assistance:** Reviewed React components, state management, Axios integration, form handling, search, and filtering.
- **Independent Verification:** Executed the frontend ESLint check and tested application workflows.
- **Improvements Implemented:** Refactored the Applications component to resolve React hook lint issues and introduced loading and error states.
- **Outcome:** Frontend ESLint check passed with zero errors and warnings.

### Activity 5: Full-Stack Testing and Debugging Review

- **Code0 Assistance:** Reviewed frontend-backend integration, MongoDB configuration, API handling, validation, error handling, and production readiness.
- **Independent Verification:** Executed frontend linting, production build, backend JavaScript syntax checks, and Git diff validation.
- **Outcome:** All executed checks passed. Identified remaining improvements involving authentication, environment configuration, CORS restrictions, server-side validation, and pagination.

### Key Takeaway

Code0 helped improve development efficiency by supporting code understanding, debugging, and code reviews. Its recommendations were evaluated independently, selected improvements were implemented, and the application was verified through manual testing and development checks.


## Author

**Sudhiksha D K**

GitHub: [Sudhiksha16](https://github.com/Sudhiksha16)

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
