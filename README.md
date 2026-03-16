# Cognifyz Full Stack Weather Application

## Internship Project – Cognifyz Technologies

This project is developed as part of the Cognifyz Technologies Internship Program.
The application demonstrates advanced backend and frontend development using Node.js, Express, MongoDB, and external APIs.

---

## Project Overview

The application allows users to:

• Register and login securely
• Fetch real-time weather information
• Access protected routes using authentication
• Use server-side caching for faster responses
• Process background tasks using job queues
• Interact with RESTful APIs

The project also integrates an external weather service to display live weather data for any city.

---

## Technologies Used

Backend
• Node.js
• Express.js
• MongoDB
• JWT Authentication
• Axios

Frontend
• HTML
• CSS
• JavaScript

Additional Tools
• Node Cache (server caching)
• Morgan (request logging)
• Express Rate Limit (API protection)

External API
OpenWeather API for live weather data.

---

## Project Structure

cognifyz-project
│
├── cache
│   └── cache.js
│
├── config
│   └── db.js
│
├── middleware
│   └── auth.js
│
├── models
│   └── User.js
│
├── public
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── queue
│   └── weatherQueue.js
│
├── routes
│   ├── authRoutes.js
│   └── weatherRoutes.js
│
├── server.js
├── package.json
└── README.md

---

## Features

User Authentication
Secure user registration and login with encrypted passwords and JWT tokens.

Weather Dashboard
Users can search for any city and view real-time weather information.

RESTful API
Backend APIs provide data to the frontend and integrate with third-party services.

Server Caching
Weather responses are cached to improve performance and reduce API calls.

Rate Limiting
Limits the number of API requests to prevent abuse.

Middleware Logging
Tracks and logs incoming requests for debugging and monitoring.

---

## Installation

Clone the repository:

git clone https://github.com/yourusername/cognifyz-project.git

Navigate to the project folder:

cd cognifyz-project

Install dependencies:

npm install

Run the server:

node server.js

Open the browser:

http://localhost:3000

---

## API Endpoints

User Registration
POST /api/register

User Login
POST /api/login

Protected Route
GET /api/profile

Weather Data
GET /api/weather?city=CityName

---

## Future Improvements

• Weather forecast feature
• User weather search history
• UI improvements with animations
• Deployment on cloud platform

---

## Author

Vivek Chandrakant Thakur
Computer Engineering Student

---

## License

This project is created for educational purposes as part of the Cognifyz Internship Program.
