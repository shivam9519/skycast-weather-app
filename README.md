# SkyCast – Weather Forecast Application

A full-stack weather application built using the MERN-style architecture (React, Node.js and Express) that allows users to search for cities and view current weather conditions and a 5-day forecast.

## Live Demo

- **Frontend:** https://skycast-weather-app-flax.vercel.app/
- **Backend:** https://skycast-weather-app-iose.onrender.com/

## Features

- Search weather by city name.
- View current temperature and feels-like temperature.
- Check humidity, wind speed and precipitation.
- View a 5-day weather forecast.
- Display daily maximum and minimum temperatures.
- Loading and error handling.
- Responsive user interface.
- Backend API integration.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- REST API
- CORS
- dotenv
- express-rate-limit

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting

## Project Architecture

```text
User
 |
 v
React Frontend (Vercel)
 |
 | HTTP Request
 v
Express Backend (Render)
 |
 v
Weather API
 |
 v
Weather Data
 |
 v
React UI
```

## Project Structure

```text
skycast-weather-app/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these steps to run SkyCast locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/skycast-weather-app.git
cd skycast-weather-app
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| GET | `/api/weather?city=Delhi` | Fetch weather for a city |

### Example Request

```http
GET /api/weather?city=Delhi
```

### Example Response Structure

```json
{
  "success": true,
  "data": {
    "location": {},
    "current": {},
    "daily": {}
  }
}
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `FRONTEND_URL` | Allowed frontend origin |
| `VITE_API_BASE_URL` | Backend URL used by frontend |

**Important:** Never commit API keys, passwords, or `.env` files to GitHub.

## Future Improvements

- Add location-based weather detection.
- Add recent search history.
- Improve weather icons and animations.
- Add detailed hourly forecasts.
- Improve caching and API error handling.

## Author

Developed as a full-stack development project to learn and implement frontend development, backend API integration, deployment, and production configuration.

---

If you find this project useful, consider giving it a ⭐ on GitHub!
