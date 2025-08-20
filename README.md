# Task Board API

A modern, professional task management API built with NestJS, TypeScript, and PostgreSQL. This application provides a comprehensive RESTful API for managing users and tasks with authentication, authorization, and full CRUD operations.

## Features

- **User Management**: Complete user registration, authentication, and profile management
- **Task Management**: Full CRUD operations for tasks with user ownership
- **JWT Authentication**: Secure token-based authentication
- **UUID Primary Keys**: Professional UUID-based entity identification
- **Database Integration**: PostgreSQL with TypeORM
- **API Documentation**: Auto-generated Swagger/OpenAPI documentation
- **Input Validation**: Comprehensive request validation with class-validator
- **Error Handling**: Global exception filters and proper error responses
- **Testing**: Unit and E2E tests with Jest
- **Docker Support**: Containerized application with Docker Compose

## Tech Stack

- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest, Supertest
- **Containerization**: Docker, Docker Compose

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd nest-taskboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
```bash
# Copy the example environment file
cp env.example .env
# Edit .env with your database credentials and JWT secret
```

4. **Database Setup**
```bash
# Using Docker Compose (recommended)
docker-compose up -d

# Or set up PostgreSQL manually and update .env accordingly
```

## Running the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run start:prod

# Using Docker
docker-compose up
```

The API will be available at `http://localhost:3000`

## API Documentation

Once the application is running, you can access the interactive API documentation at:
- **Swagger UI**: `http://localhost:3000/api`

## API Endpoints

### Authentication (Public)
- `POST /auth/signup` - Register a new user (returns user data, no token)
- `POST /auth/login` - Login and get JWT token

### User Profile (Protected - requires authentication)
- `GET /users/me` - Get current user profile
- `PATCH /users/me` - Update profile (name and email only)
- `DELETE /users/me` - Delete current user account

### Tasks (Protected - requires authentication)
- `GET /tasks` - Get my tasks (paginated)
- `GET /tasks/:id` - Get my task by ID
- `POST /tasks` - Create a new task (unique titles per user)
- `PATCH /tasks/:id` - Update task status only
- `DELETE /tasks/:id` - Delete my task

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## Database Schema

### User Entity
- `id` (UUID) - Primary key
- `name` (string) - User's full name
- `email` (string) - Unique email address
- `password` (string) - Hashed password
- `tasks` - One-to-many relationship with tasks

### Task Entity
- `id` (UUID) - Primary key
- `title` (string) - Task title
- `description` (string) - Task description
- `status` (enum) - PENDING, IN_PROGRESS, DONE
- `userId` (UUID) - Foreign key to user
- `user` - Many-to-one relationship with user

## Environment Variables

Required environment variables (see `env.example`):

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=taskboard_user
DB_PASSWORD=taskboard_password
DB_DATABASE=taskboard_db

# JWT
JWT_SECRET=your-secret-key

# Application
NODE_ENV=development
PORT=3000
```

## Docker Support

The project includes Docker support for easy deployment:

```bash
# 1. Copy environment file and configure it
cp env.example .env
# Edit .env file with your database credentials and JWT secret
# Important: Set DB_HOST=postgres for Docker

# 2. Start with Docker (choose one)
npm run docker:up              # Start and show logs
npm run docker:up:detached     # Start in background

# 3. View logs
npm run docker:logs

# 4. Restart just the app
npm run docker:restart

# 5. Stop containers
npm run docker:down

# 6. Clean up everything (containers, volumes, unused images)
npm run docker:clean
```

### Available Docker Scripts:
- `npm run docker:build` - Build Docker images
- `npm run docker:up` - Start containers (with logs)
- `npm run docker:up:detached` - Start containers in background
- `npm run docker:down` - Stop containers
- `npm run docker:logs` - View app logs
- `npm run docker:restart` - Restart the app container
- `npm run docker:clean` - Clean up everything

## Project Structure

```
src/
├── auth/                    # Authentication module
│   ├── dto/                 # Auth-specific DTOs
│   ├── auth.controller.ts   # Auth endpoints
│   ├── auth.service.ts      # Auth business logic
│   ├── auth.module.ts       # Auth module configuration
│   ├── jwt-auth.guard.ts    # JWT authentication guard
│   └── jwt.strategy.ts      # JWT strategy
├── common/                  # Shared utilities
│   ├── decorators/          # Custom decorators
│   ├── filters/             # Exception filters
│   ├── pipes/               # Custom validation pipes
│   ├── interfaces/          # Shared interfaces
│   └── constants/           # Application constants
├── tasks/                   # Tasks module
│   ├── dto/                 # Task-specific DTOs
│   ├── entities/            # Task entity
│   ├── tasks.controller.ts  # Task endpoints
│   ├── tasks.service.ts     # Task business logic
│   └── tasks.module.ts      # Task module configuration
├── users/                   # Users module
│   ├── dto/                 # User-specific DTOs
│   ├── entities/            # User entity
│   ├── users.controller.ts  # User endpoints
│   ├── users.service.ts     # User business logic
│   └── users.module.ts      # User module configuration
├── app.controller.ts        # Root controller
├── app.service.ts           # Root service
├── app.module.ts            # Root module
└── main.ts                  # Application entry point
```

### Architecture Benefits

✅ **Feature-Based Organization**: Each module contains its own DTOs, entities, and business logic
✅ **Separation of Concerns**: Clear boundaries between authentication, user management, and tasks
✅ **Shared Utilities**: Common decorators, filters, and pipes in `/common` folder
✅ **Scalability**: Easy to add new modules without affecting existing code
✅ **Maintainability**: Co-located files make features easier to understand and modify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.