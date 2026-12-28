# SpendWise - MERN Expense Tracker

A full-stack expense tracker to record income and expenses, view balance, and understand spending by category.

## Live Demo
- Frontend: https://spendwise-theta-gilt-49.vercel.app
- Backend: https://spendwise-api-n3ov.onrender.com

## Features
- User registration and login with JWT authentication
- Add, view, and delete income/expense transactions
- Automatic balance, income, and expense calculation
- Category-wise spending visualisation
- REST APIs with validation and error handling
- MongoDB Atlas database integration

## Tech Stack
MongoDB, Express.js, React.js (Vite), Node.js, Mongoose, JWT

## Architecture
React frontend (Vercel) -> Express REST API (Render) -> MongoDB Atlas
Backend is organised into routes, controllers, models, and middleware.
Frontend is organised into pages, components, and API services.

## Setup
Backend:
cd backend
npm install
Create .env with MONGO_URI, JWT_SECRET, PORT
npm start

Frontend:
cd frontend-react
npm install
Create .env with VITE_API_URL=http://localhost:5000
npm run dev

## Testing
Tested registration, login, adding/deleting transactions, balance updates, and API responses. Verified data persistence in MongoDB Atlas and the deployed frontend-backend connection.

## Known Limitations
- Free-tier backend may take a few seconds to wake up on first load
- No password reset flow yet

## AI Development Experience: Code0
I used the Code0 VS Code extension during development:
1. Project understanding: Explored frontend and backend module structure. Verified by opening the actual folders and files.
2. Component development: Understood how dashboard, transaction form, and list components connect. Verified props and state manually.
3. API creation: Traced routes to controllers to models for transaction CRUD. Verified endpoints by testing API responses.
4. Database integration: Checked how the Transaction model connects to controllers. Verified saved documents in MongoDB Atlas.
5. Debugging: Located where API URLs and environment variables were referenced during deployment. Verified values manually in Vercel and Render.

## Screenshots
[Add screenshots here]
