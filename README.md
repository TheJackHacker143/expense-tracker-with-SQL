# 💰 Expense Tracker with Premium Membership

A full-stack expense management web application that allows users to securely manage their daily expenses, track their spending, and unlock premium features through online payments.

This project demonstrates practical experience in backend development, REST APIs, database management, authentication, payment gateway integration, and secure application design.

---

# 🚀 Features

## 👤 User Authentication & Authorization

* User registration and login system
* Secure password hashing using bcrypt
* JWT-based authentication
* Protected routes for authorized users only
* Session handling using authentication tokens

---

## 💵 Expense Management

Users can efficiently manage their expenses with features like:

* Add new expenses
* View all personal expenses
* Delete unnecessary expense records
* Store and retrieve expense data from the database
* User-specific expense management

---

## ⭐ Premium Membership System

Users can upgrade to a premium membership through online payment.

Premium users get access to additional features:

* Premium status activation after successful payment
* Premium feature authorization
* Access control based on membership status

---

## 🏆 Leaderboard Feature

Premium users can view a leaderboard that displays users based on their total expenses, providing a comparison of overall spending.

---

## 🔐 Password Recovery System

Implemented a complete password reset workflow:

* Forgot password request
* Email-based password reset link
* Unique reset token generation
* Token expiration handling for enhanced security
* Secure password update functionality

---

# 🛠️ Technology Stack

## Backend

* Node.js
* Express.js
* RESTful APIs
* Sequelize ORM

## Database

* MySQL

## Frontend

* HTML5
* CSS3
* JavaScript

## Authentication & Security

* JWT (JSON Web Token)
* bcrypt password hashing
* Environment variables using dotenv

## External Services

* Cashfree Payment Gateway
* Email service for password recovery

---

# 🏗️ Project Architecture

The application follows a client-server architecture:

## Backend

The backend is responsible for:

* Handling REST API requests
* Managing user authentication
* Performing database operations
* Processing payments
* Managing premium memberships
* Handling password reset functionality

Main backend modules:

```
Backend
│
├── Routes
├── Controllers
├── Models
├── Middleware
├── Services
├── Database Configuration
└── Utility Functions
```

---

## Frontend

The frontend provides a simple and user-friendly interface for:

* User signup and login
* Expense management
* Premium membership upgrade
* Leaderboard access
* Password reset flow

---

# 🗄️ Database Design

The application uses MySQL with Sequelize ORM for database management.

Main entities:

### User

Stores user information including:

* Name
* Email
* Encrypted password
* Premium membership status

### Expense

Stores expense details related to users:

* Expense amount
* Description
* Category
* User association

### Orders / Payments

Stores payment information and membership upgrade details.

### Password Reset Requests

Stores reset tokens and password recovery information.

---

# 🔄 Application Workflow

1. A user creates an account and logs in securely.
2. JWT tokens are used to authenticate protected requests.
3. Users can create, view, and remove their expenses.
4. Expense records are stored in the MySQL database.
5. Users can upgrade to premium membership through Cashfree payment.
6. After successful payment, premium privileges are activated.
7. Premium users can access the leaderboard.
8. Users can recover forgotten passwords through an email-based reset process.

---

# ⚙️ Installation & Setup

## 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

---

## 2. Install dependencies

### Backend

```bash
npm install
```

---

## 3. Configure Environment Variables

Create a `.env` file in the backend directory and add:

```env
DB_NAME=your_database_name
DB_USER=your_database_username
DB_PASSWORD=your_database_password
JWT_SECRET=your_secret_key

CASHFREE_APP_ID=your_cashfree_app_id
CASHFREE_SECRET_KEY=your_secret_key

EMAIL_USERNAME=your_email
EMAIL_PASSWORD=your_email_password
```

---

## 4. Run the Application

Start the backend server:

```bash
npm start
```

Open the frontend files in your browser or run them using a local server.

---

# 🔮 Future Improvements

Possible enhancements:

* Expense analytics and charts
* Monthly and yearly reports
* Expense filtering and searching
* Better mobile responsiveness
* Notification system
* Export expenses to PDF or Excel

---

# 👨‍💻 Author

**Jagannath Parida**

📧 Email: [paridaj819@gmail.com](mailto:paridaj819@gmail.com)

---

## ⭐ Project Highlights

This project showcases strong understanding of:

* Full-stack web development
* REST API development
* Database design and relationships
* Authentication and authorization
* Secure password handling
* Payment gateway integration
* Backend architecture and code organization

If you found this project useful, feel free to give it a ⭐ on GitHub.
