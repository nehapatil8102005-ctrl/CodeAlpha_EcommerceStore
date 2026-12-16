# CodeAlpha E-commerce Store

A simple full stack e-commerce website built for the CodeAlpha Full Stack Development internship (Task 1).

## Features
- Product listing and product details page
- Shopping cart (add, remove, change quantity)
- User registration and login (JWT authentication)
- Order placement and order history
- MongoDB database for users, products and orders

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Auth: bcryptjs, JSON Web Token

## How to run
1. Install packages: npm install
2. Create a .env file (see .env.example) and add your MongoDB connection string
3. Add sample products: node seed.js
4. Start the server: node server.js
5. Open http://localhost:3000 in your browser

## API Endpoints
- POST /api/auth/register - register a user
- POST /api/auth/login - login
- GET /api/products - list products
- GET /api/products/:id - product details
- POST /api/orders - place an order (login required)
- GET /api/orders/my - my orders (login required)
