# Bloom — Flower E-Commerce Platform

Bloom is a full-stack e-commerce web application for an online flower store.

## Features

### Customer Features

- User registration and login
- Email verification
- Browse flower products
- Custom bouquet creation
- Shopping cart
- Saved delivery addresses
- Checkout
- Razorpay test payment integration
- Order confirmation
- Order history
- Order status tracking

### Admin Features

- Admin authentication
- View customer orders
- View order items and quantities
- View order totals
- Update order status

## Technology Stack

- React
- Vite
- React Router
- Node.js
- Express.js
- Supabase
- PostgreSQL
- Razorpay

## Payment

Razorpay is integrated using its Test Mode environment.

Payment flow:

Cart → Checkout → Razorpay → Payment Verification → Order Creation → Order Confirmation

No real payments are processed.

## Database

Supabase PostgreSQL is used to store:

- User profiles
- Delivery addresses
- Orders
- Order items

Supabase Authentication is used for user accounts and login.

## Security

- Environment files are excluded from Git.
- Private API credentials are not stored in the repository.
- Supabase Row Level Security is used for protected data.

## Running Locally

Clone the repository:

git clone https://github.com/chakiman/bloom-flower-store.git

Install frontend dependencies:

cd frontend
npm install

Install backend dependencies:

cd backend
npm install

Create the required environment files and add your Supabase and Razorpay credentials.

Start the backend:

node server.js

Start the frontend:

npm run dev

## Author

Swapnil Chaki

GitHub: https://github.com/chakiman