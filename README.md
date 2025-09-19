# SIH-Routing
Project structure
MindfulU-Project/ (or SIH2025/)
├── backend/
│   ├── node_modules/           <-- (Automatically created by npm install)
│   ├── src/
│   │   ├── models/
│   │   │   ├── Appointment.js  <-- Mongoose Schema
│   │   │   └── User.js         <-- Mongoose Schema
│   │   ├── routes/
│   │   │   ├── appointment.js  <-- API endpoints for /api/appointments
│   │   │   ├── auth.js         <-- API endpoints for /api/auth
│   │   │   ├── mood.js         <-- Required to resolve the import error
│   │   │   └── profile.js      <-- API endpoints for /api/users
│   │   └── server.js           <-- Main Express application file
│   ├── .env                    <-- Environment variables (MONGO_URI, PORT)
│   └── package.json            <-- Project config (Must contain "type": "module")
│
└── public/                     <-- Your Frontend Assets (Served by Express)
    ├── appointment_booking.html
    ├── login_signup.html
    ├── mindfulu_chatbot.html
    ├── mindfulu_peer_community.html
    ├── mindfulu_settings.html
    ├── my_profile.html
    ├── resource_hub.html
    ├── student_dashboard.html
    └── welcome.html
