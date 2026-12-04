# IronForge — Gym Management System

IronForge is a full-stack gym management web application designed to simplify gym operations. Administrators can manage members, memberships, trainers, workout plans, and class bookings. Customers can access their profiles, view membership information, and manage workout bookings through a dedicated dashboard.

## Features

### Admin Dashboard
- View and manage customer class bookings.
- Confirm, cancel, and delete bookings.
- View and manage member accounts.
- Assign membership plans to customers.
- Prevent duplicate active membership assignments.
- Renew memberships while preserving previous membership records.
- Manage trainers and membership plans.
- Track membership status, expiry dates, and remaining days.
- Search and filter records where supported.

### Customer Dashboard
- View profile information.
- View current membership details and expiry dates.
- Browse available trainers.
- Book workout classes by selecting a trainer, workout, date, and time.
- Add optional booking notes.
- View existing bookings and their statuses.
- Cancel eligible bookings.
- Log out of the dashboard.

### Membership Management
- Validate membership and plan details.
- Prevent renewal of cancelled memberships.
- Prevent duplicate active memberships during renewal.
- Preserve previous membership records.
- Use MongoDB transactions to keep renewal operations consistent.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| API | REST APIs |
| Database | MongoDB Atlas |
| Database ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Authorization | Role-based access control |

## Project Structure

The main project files are organized as follows:

```text
pro-gym/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Membership.js
│   │   ├── Plan.js
│   │   ├── Trainer.js
│   │   └── User.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── routes/
│   │   └── auth.js
│   └── .env
├── disicipline.html
├── admin-dashboard.html
├── ironforge-member-dashboard.html
├── images/
└── README.md
```

*Note: The `.env` file is created locally and should not be committed to GitHub. Adjust the structure above if any filenames differ in your current project.*

## Setup and Installation

### 1. Install the prerequisites

- Install [Node.js](https://nodejs.org/).
- Configure a [MongoDB Atlas](https://www.mongodb.com/atlas) database.
- Install [Visual Studio Code](https://code.visualstudio.com/).
- Clone or download the IronForge project.

### 2. Install backend dependencies

Open a terminal in Visual Studio Code and navigate to the backend folder:

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a file named `.env` inside the `backend` folder.

Add the following variables using your own credentials:

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
PORT=5000
JWT_SECRET=YOUR_PRIVATE_RANDOM_SECRET
```

Replace the placeholder values with your actual configuration. Use a strong, private JWT secret and ensure your MongoDB connection string is kept confidential.

### 4. Start the backend server

From the backend folder, run:

```bash
npm start
```

When the configuration is correct, the backend should connect to MongoDB and run at:

```text
http://localhost:5000
```

You can check the root endpoint in your browser to confirm that the server is responding.

### 5. Open the frontend

Open the project in Visual Studio Code and launch the main frontend page, `disicipline.html`, using your configured local development server, such as the Live Server extension.

Ensure the frontend API base URL matches the backend address:

```javascript
const API_BASE_URL = "http://https://ironforge-backend-ap3v.onrender.com/api";
```

## Testing

The following workflows have been manually checked during development:

- Admin booking confirmation, cancellation, and deletion.
- Customer booking cancellation and booking status synchronization.
- Membership details across the admin and customer dashboards.
- Duplicate membership assignment prevention.
- Membership renewal and preservation of previous records.
- Admin and customer logout navigation.
- Dashboard layout and responsive styling.

## Security Notes

- Keep MongoDB credentials and JWT secrets private.
- Store sensitive configuration in the local `.env` file.
- Never commit `.env`, passwords, private keys, or access tokens.
- Protect administrative API endpoints with authentication and role-based authorization.
- Validate incoming data on the backend instead of relying only on frontend validation.

## Future Improvements

- Automated backend and integration tests.
- Secure production deployment.
- Improved monitoring and error logging.
- Additional customer membership and payment workflows.

## Author

**Srinivasan V**  
B.Tech Information Technology

---

*IronForge — Train Hard. Stay Strong.*
