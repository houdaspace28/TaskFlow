# TaskFlow Backend

Spring Boot 3 backend for the TaskFlow project management application. Provides a secure REST API for managing projects, tasks, and team workflows with JWT-based authentication and role-based access control.

## Architecture

This backend follows a clean layered architecture:

- **Controller layer**: REST API endpoints with validation
- **Service layer**: Business logic and transaction management
- **Repository layer**: JPA repositories for data access
- **Entity layer**: JPA entities with relationships
- **Security layer**: JWT-based authentication and authorization

## Tech Stack

- **Java 17** with Spring Boot 3.2
- **Spring Security 6** with JWT (JSON Web Tokens)
- **Spring Data JPA** with Hibernate
- **PostgreSQL** (production) / H2 (development)
- **Lombok** for boilerplate reduction
- **MapStruct** for DTO mapping
- **Maven** for dependency management
- **JUnit 5** + Mockito for testing

## Features

### Authentication & Authorization
- User registration and login with JWT tokens
- BCrypt password hashing
- Role-based access control (ADMIN, MANAGER, USER)
- Token-based stateless sessions
- HTTP filter for request authentication

### Project Management
- Create, read, update, delete projects
- Project ownership and member management
- Many-to-many relationship between users and projects

### Task Management with Workflow
- Full CRUD operations for tasks
- Task workflow states (TODO → IN_PROGRESS → IN_REVIEW → DONE / BLOCKED)
- Priority levels (LOW, MEDIUM, HIGH, URGENT)
- Task assignment to team members
- Comments on tasks
- Search and filtering capabilities
- Due date management

### Data Validation
- Bean Validation (Jakarta Validation) on DTOs
- Custom exception handling with structured error responses
- Global exception handler for consistent API responses

## Project Structure

```
src/main/java/com/taskflow/
├── TaskFlowApplication.java       # Main Spring Boot application
├── config/                         # Configuration classes
│   ├── ApplicationConfig.java     # Beans (auth, password encoder)
│   └── SecurityConfig.java        # Security filter chain & CORS
├── controller/                     # REST API endpoints
│   ├── AuthController.java
│   ├── ProjectController.java
│   └── TaskController.java
├── dto/                            # Data Transfer Objects
│   ├── AuthRequest.java
│   ├── AuthResponse.java
│   ├── RegisterRequest.java
│   ├── ProjectDto.java
│   └── TaskDto.java
├── entity/                         # JPA entities
│   ├── User.java
│   ├── Project.java
│   ├── Task.java
│   ├── Comment.java
│   ├── Role.java (enum)
│   ├── TaskStatus.java (enum)
│   └── Priority.java (enum)
├── exception/                      # Custom exceptions
│   ├── BadRequestException.java
│   ├── ResourceNotFoundException.java
│   └── GlobalExceptionHandler.java
├── repository/                     # Spring Data JPA repositories
│   ├── UserRepository.java
│   ├── ProjectRepository.java
│   └── TaskRepository.java
├── security/                       # JWT & authentication
│   ├── JwtService.java
│   └── JwtAuthenticationFilter.java
└── service/                        # Business logic
    ├── AuthService.java
    ├── ProjectService.java
    └── TaskService.java
```

## Setup & Installation

### Prerequisites
- Java 17 or later
- Maven 3.8+
- PostgreSQL 14+ (or use H2 for development)

### Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE taskflow;
CREATE USER taskflow WITH PASSWORD 'taskflow';
GRANT ALL PRIVILEGES ON DATABASE taskflow TO taskflow;
```

### Configuration

Edit `src/main/resources/application.properties` if needed:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/taskflow
spring.datasource.username=taskflow
spring.datasource.password=taskflow

app.jwt.secret=YourSecretKey
app.jwt.expiration=86400000

app.cors.allowed-origins=http://localhost:4200
```

### Running the Application

```bash
# Install dependencies
mvn clean install

# Run the application
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token

### Projects
- `GET /api/projects` - List user's projects
- `POST /api/projects` - Create a new project
- `GET /api/projects/{id}` - Get project details
- `PUT /api/projects/{id}` - Update a project
- `DELETE /api/projects/{id}` - Delete a project

### Tasks
- `GET /api/tasks/project/{projectId}` - List tasks for a project
- `GET /api/tasks/{id}` - Get task details
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `PATCH /api/tasks/{id}/status` - Update task status
- `DELETE /api/tasks/{id}` - Delete a task
- `GET /api/tasks/project/{projectId}/search?q=keyword` - Search tasks

### Headers for Authenticated Requests

```
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
```

## Testing

```bash
mvn test
```

## Deployment

The application can be deployed to:
- Docker containers (Dockerfile included)
- AWS Elastic Beanstalk
- Heroku
- Google Cloud Run

## Frontend

The Angular frontend for this application is available at: [taskflow-frontend](../taskflow-frontend)

## License

MIT License
