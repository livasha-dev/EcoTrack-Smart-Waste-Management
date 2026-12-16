# 🌿 EcoTrack – Smart Waste Management System

## 📌 About the Project
EcoTrack is a web-based Smart Waste Management System developed using the MERN stack. It helps citizens report garbage problems in their surroundings and allows administrators to monitor and manage waste collection activities.

The main goal is to improve waste reporting, tracking, and collection management through a simple web application.

## 🎯 Problem Statement
Improper waste disposal and delayed garbage collection can make public places unhygienic. Citizens may not have an easy way to report these issues or track whether they have been resolved.

EcoTrack provides a centralized platform to report waste problems and monitor their progress.

## ✨ Features

### 👤 Citizen
- User registration and login.
- Submit garbage reports.
- Add title, description, location, and waste category.
- View submitted reports.
- Track report status.

### 🛡️ Admin
- Secure admin login.
- View all citizen reports.
- Search and filter reports.
- Update report status.
- Delete reports.
- View dashboard statistics.
- Analyze reports using pie charts.

## 🛠️ Technologies Used
- **Frontend:** React.js, Vite, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **API Testing:** Postman
-- **Charts:** CSS-based visualizations
- **Icons:** Lucide React

## 📂 Project Structure

```text
Smart-Waste-Management/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/livasha-dev/EcoTrack-Smart-Waste-Management.git
cd Smart-Waste-Management
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smartwaste
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| POST | `/api/reports` | Submit a report |
| GET | `/api/reports/my-reports` | View own reports |
| GET | `/api/reports` | Admin: view all reports |
| PUT | `/api/reports/:id` | Admin: update status |
| DELETE | `/api/reports/:id` | Admin: delete report |

## 📊 Report Status
- Reported
- In Progress
- Collected

## 🔐 Security
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected routes for authenticated users.
- Admin-only access for report management.

## 🚀 Future Enhancements
- GPS-based waste location tracking.
- Image upload for garbage reports.
- Email notifications for status updates.
- Mobile application integration.

## 👩‍💻 Project
**EcoTrack – Smart Waste Management System**

Developed as an individual academic project.
## Screenshots

### 1. Login Page
![Login Page](screenshots/login.png)

### 2. Report Garbage Page
![Report Garbage](screenshots/report-garbage.png)

### 3. My Reports Page
![My Reports](screenshots/my-reports.png)

### 4. Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)
## Demo Login Credentials

### Citizen Account
- Email: demo.user@ecotrack.com
- Password: EcoTrackUser@123

### Admin Account
- Email: demo.admin@ecotrack.com
- Password: EcoTrackAdmin@123

These accounts are provided for demonstration and project evaluation.