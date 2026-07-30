# CampusConnect

CampusConnect is a configurable campus management platform for schools, colleges, universities, and training institutions. It brings academic operations, communication, learning resources, opportunities, and student support into one role-aware workspace.

## Features

- Secure JWT authentication with student, faculty, administrator, and department-lead roles
- Personal dashboards with attendance, notices, resources, opportunities, and timetable information
- Faculty attendance workflows, notices, resources, and opportunity publishing
- Role-aware administration for students, faculty, academic content, and updates
- AI assistant with optional Gemini integration
- Institution settings through deployment configuration, including branding and academic defaults
- Responsive React interface and Spring Boot REST API

## Screenshots

Add product screenshots to a `docs/screenshots/` directory and update these links when available.

| Login | Dashboard | Academic workspace |
| --- | --- | --- |
| `docs/screenshots/login.png` | `docs/screenshots/dashboard.png` | `docs/screenshots/resources.png` |

## Technology

| Area | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite, Material UI, Tailwind CSS, Framer Motion |
| Backend | Java 21, Spring Boot, Spring Security, Spring Data JPA |
| Data | H2 for local development; MySQL for Docker deployments |
| Authentication | JWT and role-based access control |
| Delivery | Docker, Docker Compose, Nginx |

## Project structure

```text
CampusConnect/
├── backend/
│   └── src/main/java/com/campusconnect/   # Spring Boot API
├── frontend/
│   └── src/                               # React application
├── docker-compose.yml                     # Local container stack
└── README.md
```

## Quick start

### Prerequisites

- Node.js 20 or newer
- Java 21
- Maven 3.9 or newer
- Docker Desktop (optional, for the container stack)

### Run locally

Start the API:

```bash
cd backend
mvn spring-boot:run
```

Start the web application in a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The API starts at `http://localhost:8080`.

### Run with Docker

```bash
docker compose up --build
```

The frontend is served at `http://localhost:3000` and the API at `http://localhost:8080`.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Student | `student@example.edu` | `student123` |
| Faculty | `faculty@example.edu` | `faculty123` |
| Administrator | `admin@example.edu` | `admin123` |
| Department lead | `lead@example.edu` | `lead123` |

Demo data is seeded only when the user table is empty. Change these credentials or disable the seeder before production deployment.

## Configuration

Backend defaults live in `backend/src/main/resources/application.yml` and can be overridden with environment variables:

```bash
INSTITUTION_NAME="Example University"
INSTITUTION_EMAIL="contact@example.edu"
INSTITUTION_DEFAULT_DEPARTMENT="General Studies"
INSTITUTION_DEPARTMENTS="Science,Arts,Engineering"
INSTITUTION_ACADEMIC_YEARS="Year 1,Year 2,Year 3"
INSTITUTION_SEMESTERS="Semester 1,Semester 2"
INSTITUTION_DIVISIONS="A,B,C"
GEMINI_API_KEY="your-key"
```

Set matching frontend branding at build time when required:

```bash
VITE_INSTITUTION_NAME="Example University"
VITE_INSTITUTION_TAGLINE="Connected campus management"
VITE_INSTITUTION_LOGO_URL="https://example.edu/logo.svg"
```

## Quality checks

```bash
cd frontend && npm run lint && npm run build
cd backend && mvn test
```

## Roadmap

- Persist institution, department, academic-year, semester, and division management in the administrator interface
- Add file storage and moderation for uploaded learning resources
- Add audit history, notification delivery, and configurable retention policies
- Expand automated API and browser-level test coverage
- Add deployment profiles, health monitoring, and observability integrations

## License

Add a license that matches your institution or organization before distributing the project.

## Screenshots

A quick preview of the CampusConnect interface.

<p align="center">
  <img src="docs/screenshots/preview.png" alt="CampusConnect Preview" width="1000">
</p>

> The preview showcases the Login page, Dashboard, AI Assistant, Resource Center, Notice Board, Timetable, and other core modules.
