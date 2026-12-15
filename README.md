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

## Author

**Sudhiksha D K**

GitHub: [Sudhiksha16](https://github.com/Sudhiksha16)

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.