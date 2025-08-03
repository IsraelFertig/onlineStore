# Inventory & Employee Management Store – Starter Project

This repository contains a minimal full‑stack template for building an inventory
management system with employee administration and an online shop.  It
consists of a **backend** written in Node.js/Express with MongoDB via
Mongoose, and a **frontend** built with React, Vite and Tailwind CSS.

The backend exposes RESTful API endpoints for products, employees and orders.
The frontend provides simple pages to list and create products and
employees, and to view existing orders.  You can use this as a starting
point for a much more sophisticated application—add authentication,
payments, advanced filtering/sorting, charts, dashboards, etc.

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) 18 or higher
* [MongoDB](https://www.mongodb.com/) instance running locally or in the cloud

### Backend

1. Navigate to the `backend` folder and install dependencies:

   ```bash
   cd inventory_project_skeleton/backend
   npm install
   ```

2. Copy `.env.example` to `.env` and adjust the connection string if needed:

   ```bash
   cp .env.example .env
   # edit .env to point to your MongoDB
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

   The API will be available at `http://localhost:5000/api`.

### Frontend

1. In a new terminal, navigate to the `frontend` folder and install dependencies:

   ```bash
   cd inventory_project_skeleton/frontend
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open your browser at the URL printed by Vite (typically `http://localhost:5173/`).

The frontend proxy configuration (in `vite.config.js`) will forward `/api` requests
to the backend server running on port 5000.  Tailwind is already set up; you can
customise your design in `index.css` and `tailwind.config.js`.

## Next Steps

This starter is intentionally simple.  To build a production‑ready system,
consider adding:

* **Authentication & authorization** using JWT and role‑based access control.
* **Advanced CRUD** (update & delete endpoints, input validation, image uploads).
* **Inventory logic** such as low‑stock alerts and automatic stock reduction
  when orders are placed.
* **Order lifecycle management**: paid/pending/shipped statuses, payment
  integration (e.g. Stripe or PayPal), and email notifications.
* **Employee management features** such as roles, salaries, work hours and
  reports.
* **Unit and integration tests** to ensure system reliability.

Feel free to build on top of this structure to create a more polished
application with your own requirements and user interface.