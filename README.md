# TradeFlow

TradeFlow is a full-stack stock trading and investment platform with a customer-facing React website and a separate trading dashboard.

## Features

### Public website

- Landing page with platform overview
- About, products, pricing, support, and signup pages
- Responsive navigation and footer
- React Router-based page navigation

### Trading dashboard

- Portfolio summary and watchlist
- Holdings with live MongoDB-backed data
- Positions and orders views
- Funds and applications pages
- Material UI components and chart support

### Backend

- Express REST API
- MongoDB integration through Mongoose
- Seed endpoints for sample holdings, positions, and orders
- Read endpoints for holdings and positions

## Tech Stack

- **Frontend:** React 19, React Router, React Cookie, React Toastify
- **Dashboard:** React 18, Material UI, Chart.js, Axios
- **Backend:** Node.js, Express, Mongoose, MongoDB
- **Development:** Nodemon, Create React App

## Project Structure

```text
TradeFlow/
├── backend/
│   ├── model/               # Mongoose models
│   ├── schema/              # Mongoose schemas
│   ├── index.js             # Express server and API routes
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── landing_page/    # Website pages and components
│   │   ├── test/            # React tests
│   │   └── index.js
│   └── package.json
├── dashboard/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Dashboard pages and UI
│   │   ├── data/            # Dashboard data
│   │   └── index.js
│   └── package.json
└── README.md
```

## Prerequisites

Before running the project, install:

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas

## Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
```

Example for a local MongoDB instance:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/tradeflow
```

## Installation

Clone the repository and install dependencies in each application:

```bash
cd backend
npm install

cd ../frontend
npm install

cd ../dashboard
npm install
```

## Running the Project

Start each application in a separate terminal.

### 1. Start MongoDB

Make sure your local MongoDB server is running, or configure a MongoDB Atlas connection in `backend/.env`.

### 2. Start the backend

```bash
cd backend
npm start
```

The API runs at:

```text
http://localhost:8080
```

### 3. Start the public frontend

```bash
cd frontend
npm start
```

The website runs at:

```text
http://localhost:3000
```

### 4. Start the dashboard

Because React projects use port 3000 by default, run the dashboard on another port:

```bash
cd dashboard
$env:PORT=3001; npm start
```

On Windows Command Prompt:

```cmd
set PORT=3001&& npm start
```

The dashboard runs at:

```text
http://localhost:3001
```

## API Endpoints

| Method | Endpoint        | Description               |
| ------ | --------------- | ------------------------- |
| GET    | `/`             | API health/status message |
| GET    | `/addHoldings`  | Seeds sample holdings     |
| GET    | `/addPositions` | Seeds sample positions    |
| GET    | `/addOrders`    | Seeds sample orders       |
| GET    | `/allHoldings`  | Returns all holdings      |
| GET    | `/allPositions` | Returns all positions     |

## Database Seed Data

The backend provides development seed endpoints:

```text
http://localhost:8080/addHoldings
http://localhost:8080/addPositions
http://localhost:8080/addOrders
```

Open these endpoints once during setup to populate MongoDB with sample records.

## Available Scripts

Run these scripts from inside `frontend` or `dashboard`:

```bash
npm start   # Start the development server
npm test    # Run tests in watch mode
npm run build # Create a production build
```

Run this script from inside `backend`:

```bash
npm start   # Start the Express server with Nodemon
```

## Testing

The frontend includes React Testing Library setup. From the frontend directory, run:

```bash
npm test
```

## Production Notes

- Replace development seed endpoints or protect them before production deployment.
- Restrict CORS origins instead of allowing all origins.
- Store secrets only in environment variables.
- Configure dashboard API URLs through environment variables instead of hardcoding `localhost:8080`.
- Add authentication and authorization before exposing trading operations publicly.

## License

This project is currently provided without an explicit license.
