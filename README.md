# Doctor Tracker – Frontend

Doctor Tracker is a web-based administrative application for managing doctors and patients. It provides a dashboard to view important information and allows authenticated users to manage doctor and patient records through a simple and responsive interface.

## Live Demo

**Frontend:** https://doctor-tracker-frontend-mauve-theta.vercel.app

**Backend API:** https://doctor-tracker-backend-ochre.vercel.app

## Features

- Admin login and authentication
- Dashboard with statistics and charts
- Add, view, update, and delete doctors
- Add, view, update, and delete patients
- Search and filter records
- Pagination for data lists
- Responsive design for desktop and mobile devices
- Protected pages for authenticated users

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- TanStack React Query
- Axios
- React Hook Form
- Zod
- Recharts
- Lucide React
- shadcn/ui

## Setup Guide

### 1. Clone the repository

```bash
git clone https://github.com/mominulislamsharon/Doctor-Tracker-Frontend.git
```

### 2. Go to the project folder

```bash
cd Doctor-Tracker-Frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create environment file

Create a `.env.local` file in the project root and add:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Make sure the backend server is running locally.

### 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Environment Variables

| Variable              | Description          |
| --------------------- | -------------------- |
| `NEXT_PUBLIC_API_URL` | Backend API base URL |

For local development, use:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production, the frontend uses the deployed backend API URL.

## System Architecture

The frontend is built with Next.js and communicates with the backend through REST API requests.

- Users log in through the login page.
- The authentication token is stored in the browser.
- Axios sends API requests to the backend and includes the token in protected requests.
- TanStack React Query manages server data, loading states, caching, and updates.
- The dashboard and management pages display the data received from the backend.

## Technical Decisions

### 1. TanStack React Query for Server State Management

We used TanStack React Query to fetch and manage data from the backend. It helps with caching, loading states, and updating data after changes. This makes data management easier across different pages.

### 2. Axios for API Communication

We used Axios to communicate with the backend API. We also added a request interceptor to attach the authentication token to protected API requests. This helps us manage authenticated requests from one place.

## Screenshots

### Desktop View

![Dashboard Desktop](./screenshots/desktop-veiw.png)

### Mobile View

![Dashboard Mobile](./screenshots/doctorTracker-mobile-view.png)

## Live Links

- **Live Frontend:** https://doctor-tracker-frontend-mauve-theta.vercel.app
- **Backend API:** https://doctor-tracker-backend-ochre.vercel.app

## GitHub Repository

https://github.com/mominulislamsharon/Doctor-Tracker-Frontend
