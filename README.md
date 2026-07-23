# Fitness-center-
# GUDDA🏋️ Fitness Center Management System

A full-stack Fitness Center Management System built with **HTML, CSS, JavaScript, Node.js, Express.js, and SQLite**.

The application helps users manage their fitness activities, nutrition plans, personal profiles, and receive personalized fitness recommendations.

---

# 📌 Features

## User Authentication

- User Registration
- User Login
- Password Encryption (bcrypt)
- JWT Authentication
- Logout

---

## Dashboard

- Fitness Statistics
- Goal Progress
- Weekly Activity Chart
- Workout Summary
- Notifications
- User Profile Card

---

## Daily Activity Management

- Add Activity
- View Activities
- Update Activity
- Delete Activity
- Calories Tracking
- Exercise Duration Tracking

---

## Nutrition Management

- Add Meals
- View Meals
- Edit Meals
- Delete Meals
- Calories Monitoring
- Protein Monitoring

---

## AI Recommendation

- BMI Calculation
- Weight Analysis
- Personalized Workout Recommendation
- Nutrition Recommendation
- Fitness Goal Recommendation

---

## User Profile

- Update Personal Information
- Height
- Weight
- Phone
- Age
- Profile Picture (Future)

---

## Reports

- Weekly Report
- Monthly Report
- Calories Report
- Nutrition Report

---

# 🛠 Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 5

---

## Backend

- Node.js
- Express.js

---

## Database

- SQLite3

---

## Authentication

- bcrypt
- JSON Web Token (JWT)

---

## Other Packages

- dotenv
- cors
- nodemon
- multer

---

# 📂 Project Structure

```
Fitness-Center/

backend/
│
├── config/
├── controllers/
│   ├── activityController.js
│   ├── authController.js
│   ├── nutritionController.js
│   ├── recommendationController.js
│   └── profileController.js
│
├── database/
│   ├── database.js
│   └── fitness.db
│
├── middleware/
│   └── auth.js
│
├── models/
│
├── routes/
│   ├── activityRoutes.js
│   ├── authRoutes.js
│   ├── nutritionRoutes.js
│   ├── recommendationRoutes.js
│   └── profileRoutes.js
│
├── uploads/
│   └── profile/
│
├── utils/
│
├── app.js
├── server.js
├── package.json
└── .env

frontend/
│
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── activity.html
├── nutrition.html
├── recommendation.html
├── profile.html
│
├── css/
│   ├── style.css
│   ├── dashboard.css
│   └── profile.css
│
├── js/
│   ├── login.js
│   ├── register.js
│   ├── dashboard.js
│   ├── activity.js
│   ├── nutrition.js
│   ├── recommendation.js
│   └── profile.js
│
└── images/
    ├── icons/
    ├── foods/
    ├── exercises/
    └── profile/

README.md
```

---

# ⚙ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Fitness-Center.git
```

---

## 2. Open the Project

```bash
cd Fitness-Center
```

---

## 3. Install Backend Dependencies

```bash
cd backend
```

```bash
npm install
```

---

## 4. Create Environment File

Create a file named:

```
.env
```

Example:

```env
PORT=5000
JWT_SECRET=fitness_secret
```

---

## 5. Start Backend

```bash
npm run dev
```

or

```bash
node server.js
```

Expected output:

```
Connected to SQLite Database
Tables created successfully
Server running on port 5000
```

---

## 6. Start Frontend

Open the **frontend** folder.

Run using **VS Code Live Server**.

or

```bash
python -m http.server 5500
```

Open:

```
http://localhost:5500
```

---

# API Endpoints

## Authentication

| Method | Endpoint |
|----------|----------------------------|
| POST | /api/auth/register |
| POST | /api/auth/login |

---

## Activity

| Method | Endpoint |
|----------|-------------------------|
| GET | /api/activity |
| POST | /api/activity |
| PUT | /api/activity/:id |
| DELETE | /api/activity/:id |

---

## Nutrition

| Method | Endpoint |
|----------|-------------------------|
| GET | /api/nutrition |
| POST | /api/nutrition |
| PUT | /api/nutrition/:id |
| DELETE | /api/nutrition/:id |

---

## Recommendation

| Method | Endpoint |
|----------|-----------------------------|
| POST | /api/recommendation |

---

# Database Tables

## users

- id
- fullname
- email
- password
- created_at

---

## activities

- id
- date
- activity
- duration
- calories
- created_at

---

## nutrition

- id
- mealType
- foodName
- calories
- protein
- created_at

---

# Future Improvements

- Profile Image Upload
- Dark Mode
- Admin Dashboard
- Email Verification
- Password Reset
- Exercise Videos
- Water Intake Tracker
- Push Notifications
- PDF Report Export
- Excel Export
- Cloud Deployment
- AI Chat Assistant
- Mobile Responsive Improvements

---

# Author

**Gudina Bogale**

Department of Electrical and Computer Engineering

---

# License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute this project for educational and personal purposes.

---

# Acknowledgements

- Node.js
- Express.js
- SQLite
- Bootstrap
- JavaScript
- HTML5
- CSS3