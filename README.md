# Planinska Vikendica — Mountain Cabin Booking Platform

![Planinska Vikendica](frontend/app/src/assets/Logo.svg)

A full-stack web application for listing, discovering and booking mountain cabins, developed for the Internet Application Programming course at the University of Belgrade, School of Electrical Engineering.

The application supports three registered roles — tourists, cabin owners and administrators — and public browsing for guests. It combines an Angular frontend, an Express REST API and MongoDB persistence.

## Features

| Role | Main capabilities |
| --- | --- |
| Guest | Browse cabins, search by name or location, sort listings, register and sign in |
| Tourist | View cabin details, photo galleries and maps; request reservations, calculate prices, view and cancel bookings, review completed stays and manage a profile |
| Owner | Manage cabin listings, photo galleries, prices and locations; accept or reject booking requests, view availability calendars and reservation statistics, and manage a profile |
| Administrator | Approve or reject registrations, manage user accounts, inspect listings, temporarily block poorly rated cabins, and administer user details |

## Architecture

```mermaid
flowchart LR
    A[Angular frontend] -->|HTTP / REST| B[Express API]
    B --> C[MongoDB via Mongoose]
    B --> D[Local image uploads]
```

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | Angular 18, TypeScript, Angular Material, Bootstrap, Leaflet, FullCalendar, Chart.js, RxJS |
| Backend | Node.js, Express, TypeScript, MongoDB, Mongoose, Multer, bcrypt |

## Repository structure

```text
backend/
  src/
    config/       Upload configuration
    controllers/  Business logic
    models/       Mongoose models
    routers/      Express routes
    server.ts     Application and database initialization
  uploads/        Uploaded images
  package.json
frontend/
  app/
    src/app/
      admin/      Administration views
      turista/    Tourist views
      vlasnik/    Owner views
      services/   Backend communication
      models/     Client data models
    package.json
```

## Local development

Requirements: Node.js and npm, a local MongoDB server, and optionally Angular CLI 18.

```bash
git clone https://github.com/t0tke/PlaninskaVikendica.git
cd PlaninskaVikendica
```

Start MongoDB. The backend defaults to `mongodb://127.0.0.1:27017/planinska_vikendica`. Collections are created on the first write.

### Backend

```bash
cd backend
npm install
npm install bcrypt multer
npm install --save-dev @types/multer
npm run build
npm start
```

The backend is expected at `http://localhost:4000`.

### Frontend

In a separate terminal, from the repository root:

```bash
cd frontend/app
npm install
npm install chart.js
npm start
```

Open `http://localhost:4200`.

The additional dependency-install commands reflect the original manifests and setup instructions. The package manifests are unchanged; these commands have not been rerun as part of this documentation update.

## Data model

| Collection | Purpose |
| --- | --- |
| `users` | Accounts, roles, contact information and registration status |
| `vikendice` | Cabin listings, prices, images, locations and reviews |
| `rezervacije` | Bookings, guests, pricing, request status and reviews |

Reservation statuses: `naCekanju` (pending), `prihvacena` (accepted), `odbijena` (rejected), `otkazana` (cancelled).

## REST API

| Route group | Responsibility |
| --- | --- |
| `/users` | Accounts, sign-in, registration, profiles and administration |
| `/vikendica` | Cabin listing management and reviews |
| `/rezervacija` | Booking creation, processing, history and statistics |
| `/uploads` | Access to uploaded images |

The frontend expects the backend on port 4000; the backend expects a local MongoDB instance. For a different development environment, adjust the URLs in the Angular services and the connection string in `backend/src/server.ts`.

## Author

[Mihailo Todorović](https://github.com/t0tke) · School of Electrical Engineering, University of Belgrade
