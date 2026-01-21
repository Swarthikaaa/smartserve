Silfra SmartServe – Food Ordering Website

Project Overview

Silfra SmartServe is a full-stack web application for online food ordering.
It allows users to browse foods, add items to their cart, place orders, and make payments.
The application features a React frontend, Flask backend, and MySQL database.

Key Features:

Browse available foods with images, names, and prices.

Add foods to a cart and view the cart.

Place orders and track them.

Payment integration (mock implementation).

Fully responsive design for desktop and mobile.

Technologies Used
Layer	Technology
Frontend	React, CSS
Backend	Python, Flask
Database	MySQL
API	REST API
Deployment	Localhost / VPS
Folder Structure
silfra-smartserve/
│
├── backend/
│   ├── app.py
│   ├── db.py
│   ├── requirements.txt
│   └── routes/
│       └── food.py
│
├── frontend/
│   ├── package.json
│   └── src/
│       ├── App.js
│       ├── index.js
│       ├── main.css
│       ├── CartContext.js
│       ├── pages/
│       │   ├── Foods.js
│       │   ├── Cart.js
│       │   ├── Orders.js
│       │   └── Payment.js
│       └── components/
│           ├── Navbar.js
│           └── Footer.js
│
└── README.md

Installation & Setup
Prerequisites

Python 3.13+

Node.js 22+ & npm 10+

MySQL 8+

Backend Setup

Navigate to backend folder:

cd silfra-smartserve/backend


Create a virtual environment (optional but recommended):

python -m venv venv


Activate the virtual environment:

Windows:

venv\Scripts\activate
Install dependencies:

pip install -r requirements.txt


Configure MySQL database:

Create the database:

CREATE DATABASE silfra_smartserve;


Create foods table and insert sample data:

USE silfra_smartserve;

CREATE TABLE IF NOT EXISTS foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    price INT,
    image TEXT
);

INSERT INTO foods (title, price, image) VALUES
('Burger', 50, 'burger.jpg'),
('Pizza', 200, 'pizza.jpg');


Run the backend server:

python app.py


Backend should run on: http://127.0.0.1:5000

Frontend Setup

Navigate to frontend folder:

cd silfra-smartserve/frontend


Install dependencies:

npm install


Run the React app:

npm start


Frontend should run on: http://localhost:3000