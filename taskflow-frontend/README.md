# TaskFlow Frontend

Angular 17 single-page application for the TaskFlow project management system. Built with standalone components, reactive forms, and RxJS for a modern, type-safe, and maintainable codebase.

## Architecture

This frontend follows Angular 17 best practices with a feature-based folder structure:

- **Core module**: Services, guards, interceptors, and shared models
- **Features**: Auth, Projects, Tasks, Dashboard (each as a self-contained module)
- **Shared**: Reusable UI components
- **Lazy loading** for feature modules to optimize bundle size

## Tech Stack

- **Angular 17** with Standalone Components
- **TypeScript 5.2** for type safety
- **RxJS 7** for reactive state management
- **Reactive Forms** for form handling and validation
- **HttpClient** with custom interceptors
- **Router** with guards for protected routes
- **Karma + Jasmine** for testing

## Features

### Authentication
- User login and registration with form validation
- JWT token storage in localStorage
- HTTP interceptor automatically attaches Authorization header
- Auth guard protects authenticated routes
- Persistent sessions across page reloads

### Project Management
- List user's projects with metadata
- Create new projects
- View project details with task statistics
- Delete projects (with confirmation)

### Task Management with Kanban Board
- Visual Kanban board with drag-and-drop between columns (TODO, IN_PROGRESS, IN_REVIEW, DONE)
- Task creation with reactive forms
- Task editing with inline updates
- Priority badges (LOW, MEDIUM, HIGH, URGENT)
- Task assignment to team members
- Due date management
- Search and filter capabilities

### UX & Accessibility
- Responsive design (mobile-first)
- Loading states and error handling
- Form validation with inline error messages
- Toast notifications for actions
- Keyboard navigation support

## Project Structure

```
src/
├── app/
│   ├── app.config.ts                  # App configuration
│   ├── app.routes.ts                  # Main routing
│   ├── app.component.ts               # Root component
│   ├── core/                          # Core functionality
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts
│   │   ├── models/
│   │   │   └── index.ts               # TypeScript interfaces
│   │   └── services/
│   │       ├── auth.service.ts
│   │       ├── project.service.ts
│   │       └── task.service.ts
│   ├── features/                      # Feature modules
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   │   ├── project-list/
│   │   │   └── project-detail/
│   │   └── tasks/
│   │       ├── task-board/
│   │       └── task-form/
│   └── shared/
│       └── components/
└── environments/
    └── environment.ts
```

## Setup & Installation

### Prerequisites
- Node.js 18.13 or later
- npm 9+ or yarn 1.22+
- Angular CLI 17 (`npm install -g @angular/cli`)

### Installation

```bash
# Clone and install
git clone <your-repo-url>
cd taskflow-frontend
npm install
```

### Configuration

Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### Running the Application

```bash
# Development server
npm start
# or
ng serve

# Application will be available at http://localhost:4200
```

### Building for Production

```bash
ng build --configuration production
# Build artifacts in dist/taskflow-frontend
```

### Testing

```bash
# Run unit tests
ng test

# Run with code coverage
ng test --code-coverage
```

## Key Design Patterns

### Service-Based State Management
Services use `BehaviorSubject` from RxJS to expose reactive streams of state changes, allowing components to subscribe and react to data updates without complex state management libraries.

### HTTP Interceptor
The `authInterceptor` automatically injects the JWT Bearer token into all outgoing HTTP requests, keeping authentication logic centralized.

### Route Guards
The `authGuard` protects routes that require authentication, redirecting unauthenticated users to the login page.

### Standalone Components
All components use Angular 17 standalone components for better tree-shaking and reduced bundle size.

## Backend

The Spring Boot backend for this application is available at: [taskflow-backend](../taskflow-backend)

## License

MIT License
