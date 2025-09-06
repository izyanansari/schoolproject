# Digital Guardians Cyberbullying Awareness Website

## Overview

A full-stack web application designed to educate and support young people about cyberbullying. The site features educational content, advice columns, creative resources, and support information, built by Year 9 students as part of their digital citizenship project. The application is structured as a modern React frontend with an Express.js backend, designed to be informative, accessible, and youth-focused.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using a single-page application (SPA) pattern with client-side routing via Wouter. The frontend is built using Vite for fast development and optimized production builds.

**UI Framework**: Shadcn/UI components built on top of Radix UI primitives, providing accessible and customizable components. The design system uses Tailwind CSS with custom CSS variables for theming and consistent styling across the application.

**State Management**: TanStack React Query for server state management and API data fetching, with React's built-in state management for local component state.

**Styling**: Tailwind CSS with a custom design system featuring:
- CSS custom properties for theming
- Custom color palette (primary purple, secondary green, accent yellow)
- Responsive design patterns
- Typography using Inter font family
- Component variants using class-variance-authority

### Backend Architecture

**Framework**: Express.js with TypeScript, following a RESTful API pattern with `/api` prefix for all backend routes.

**Development Setup**: Hot-reload development server using tsx, with custom middleware for request logging and error handling.

**Error Handling**: Centralized error handling middleware that captures and formats errors consistently, with detailed logging for API requests including response times and payloads.

**Routing**: Modular route registration system in `server/routes.ts` with HTTP server creation and middleware setup.

### Data Storage Solutions

**Development Storage**: In-memory storage implementation using a Map-based storage class for user data during development.

**Production Database**: PostgreSQL database configured through Drizzle ORM with:
- Neon Database serverless PostgreSQL provider
- Schema defined in TypeScript using Drizzle's table definitions
- Migration management through Drizzle Kit
- Session storage using connect-pg-simple for PostgreSQL-backed sessions

**Schema Design**: User-centric schema with username/password authentication, utilizing PostgreSQL's `gen_random_uuid()` for primary keys and proper constraints for data integrity.

### Authentication and Authorization

**Session Management**: Server-side session management using express-session with PostgreSQL session store (connect-pg-simple).

**User Model**: Simple user authentication system with username and password fields, designed to be extended for additional user data as needed.

**Storage Interface**: Abstracted storage interface (IStorage) that supports both in-memory development storage and database-backed production storage, allowing for easy switching between environments.

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, TypeScript support
- **Routing**: Wouter for lightweight client-side routing
- **Build Tools**: Vite for development and production builds, ESBuild for server bundling
- **State Management**: TanStack React Query for server state management

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with PostCSS for processing
- **Icons**: Font Awesome 6.4.0 via CDN, Lucide React for additional icons
- **Typography**: Google Fonts (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)

### Database and Storage
- **Database**: Neon Database serverless PostgreSQL
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Session Storage**: connect-pg-simple for PostgreSQL session management
- **Validation**: Zod for runtime type validation, drizzle-zod for schema validation

### Development Tools
- **Replit Integration**: Custom Replit plugins for development environment
- **Error Handling**: Runtime error overlay for development
- **Code Generation**: Cartographer plugin for development insights

### Utility Libraries
- **Styling Utilities**: clsx and tailwind-merge for conditional classes, class-variance-authority for component variants
- **Date Handling**: date-fns for date manipulation
- **UI Enhancements**: cmdk for command interfaces, embla-carousel-react for carousels
- **Form Handling**: React Hook Form with Hookform resolvers for form validation

### Content and Assets
- **Images**: Unsplash integration for high-quality stock photography
- **External Resources**: Links to Australian support services (Lifeline, Kids Helpline, Beyond Blue, eSafety Commissioner)