# Food Ordering and Restaurant Management API

A RESTful backend API built using Node.js and Express.js to manage restaurants, menus, customers, food orders, order tracking, and simulated payments.

## Project Overview

This project implements the backend functionality of a food ordering platform. It provides REST API endpoints for managing restaurant information, menu items, customers, orders, and payment transactions.

The application uses JSON files for data storage and does not include a frontend. API functionality is tested using Postman.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** JavaScript
- **Module System:** CommonJS
- **Data Storage:** JSON file-based storage
- **API Testing:** Postman
- **Version Control:** Git and GitHub

## Project Structure

```text
restaurant-menu/
├── controllers/
├── routes/
├── services/
├── data/
├── utils/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Features and Team Responsibilities

| Member | Responsibility |
|---|---|
| Member 1 | Restaurant and Menu Management |
| Member 2 | Customer Management and Order Creation |
| Member 3 | Order Tracking and Status Management |
| Member 4 | Payment Management and Integration |

### Main Features

- Restaurant registration and retrieval.
- Menu item creation, retrieval, filtering, and updating.
- Customer registration and retrieval.
- Food order creation and automatic price calculation.
- Order retrieval and status management.
- Simulated payment processing with success and failure outcomes.
- Payment retrieval using order IDs.
- Input validation and error handling.
- Event-driven payment notifications using EventEmitter.

## API Endpoints

### Restaurant Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/restaurants` | Register a restaurant |
| GET | `/api/restaurants` | Retrieve all restaurants |
| GET | `/api/restaurants/:id` | Retrieve a restaurant by ID |

### Menu Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/menu-items` | Create a menu item |
| GET | `/api/menu-items` | Retrieve and filter menu items |
| PUT | `/api/menu-items/:id` | Update a menu item |

### Customer Management and Order Creation

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/customers` | Register a customer |
| GET | `/api/customers/:id` | Retrieve a customer |
| POST | `/api/orders` | Create a food order |

### Order Tracking

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders/:id` | Retrieve order details |
| PATCH | `/api/orders/:id/status` | Update order status |

### Payment Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/payments` | Process a payment |
| GET | `/api/payments/order/:orderId` | Retrieve payments for an order |

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sharonnannajohn/restaurant-menu.git
```

### 2. Navigate to the project directory

```bash
cd restaurant-menu
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

## API Testing

Postman is used to test the API endpoints.

The project includes testing for:

- Successful restaurant and menu item creation.
- Customer registration and order creation.
- Order retrieval and status updates.
- Successful and failed payment simulations.
- Invalid inputs and error handling.

## Development Workflow

Each team member initially worked on a separate feature branch:

- `feature/restaurant-menu`
- `feature/customer-order`
- `feature/order-tracking`
- `feature/payment-integration`

The feature branches were integrated into the `main` branch using Git.

GitHub was used for version control and team collaboration.

## Project Status

**Feature development and integration completed.**

The restaurant management, menu management, customer management, order creation, order tracking, and payment management modules have been integrated into the main branch.

