# Overview

EduLearn is a comprehensive online learning platform built as a full-stack web application. It provides a modern educational experience where users can browse courses, enroll in programs, track their learning progress, and interact with educational content. The platform features course categorization, instructor profiles, progress tracking, and a responsive user interface optimized for both desktop and mobile experiences.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React + TypeScript**: Modern component-based UI using React 18 with TypeScript for type safety
- **Vite**: Fast development server and build tool for optimized bundling
- **Wouter**: Lightweight client-side routing solution for single-page application navigation
- **Tailwind CSS**: Utility-first CSS framework for responsive design and consistent styling
- **shadcn/ui**: Pre-built React components using Radix UI primitives for accessibility and design consistency
- **TanStack Query**: Server state management for API calls, caching, and data synchronization

## Backend Architecture
- **Express.js**: Node.js web framework handling API routes and server logic
- **RESTful API**: Standard REST endpoints for courses, categories, instructors, enrollments, and contact messages
- **TypeScript**: Full-stack type safety with shared schema definitions
- **In-memory Storage**: Current implementation uses MemStorage class for data persistence (designed to be replaceable with database)

## Database Design
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect configured
- **Schema Structure**: 
  - Users (authentication and profiles)
  - Instructors (course creators with ratings and bio)
  - Categories (course organization)
  - Courses (main content with metadata, pricing, and relationships)
  - Enrollments (user-course relationships with progress tracking)
  - Contact messages (user communication)
  - User progress (lesson completion tracking)
- **Relationships**: Proper foreign key relationships between courses, instructors, categories, and user enrollments

## State Management
- **React Query**: Server state caching and synchronization
- **React Hooks**: Local component state management
- **Form Handling**: React Hook Form with Zod schema validation for type-safe forms

## Component Design
- **Modular Architecture**: Reusable UI components in separate files
- **Design System**: Consistent theming with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Radix UI primitives ensure WCAG compliance

## Development Workflow
- **Development**: Vite dev server with HMR for frontend, tsx for backend development
- **Build Process**: Vite handles frontend bundling, esbuild compiles backend for production
- **Type Checking**: TypeScript compiler ensures type safety across the full stack

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Node.js Backend**: Express.js, TypeScript execution (tsx)
- **Build Tools**: Vite, esbuild, PostCSS, Autoprefixer

## UI and Styling
- **Design System**: Radix UI component primitives for accessible interfaces
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono)

## Database and Data Management
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Database Driver**: Neon serverless PostgreSQL connector
- **Validation**: Zod schema validation with Drizzle integration

## Form and State Management
- **Forms**: React Hook Form with Hookform Resolvers
- **State**: TanStack React Query for server state management
- **Validation**: Zod for runtime type validation

## Development and Deployment
- **TypeScript**: Full-stack type safety
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Development**: Replit-specific plugins for development environment integration