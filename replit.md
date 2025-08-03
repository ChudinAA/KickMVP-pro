# Overview

This is a full-stack web application for KickMVP, a service that builds MVP (Minimum Viable Product) applications within 5 days. The application serves as a portfolio and lead generation website showcasing completed projects and allowing potential clients to submit contact forms. The frontend features a modern, animated single-page application with smooth scrolling chapters, while the backend provides a REST API for project data and contact form submissions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with **React** and **TypeScript**, utilizing modern development patterns:

- **Component Architecture**: Modular React components with TypeScript for type safety
- **State Management**: React Query (TanStack Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming, featuring a dark theme with electric blue and amber accent colors
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Animations**: GSAP (GreenSock) for complex animations, with custom scroll-triggered effects and particle systems

## Backend Architecture

The backend follows a **REST API** pattern using Node.js:

- **Framework**: Express.js with TypeScript for the server layer
- **Development Setup**: Vite for frontend bundling with hot module replacement in development
- **API Structure**: RESTful endpoints for projects (`/api/projects`) and contacts (`/api/contacts`)
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Processing**: JSON body parsing with URL-encoded form support

## Data Storage Solutions

The application uses a **hybrid storage approach**:

- **Development**: In-memory storage with sample data for rapid development and testing
- **Production Ready**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Database Schema**: Two main entities - Projects (portfolio items) and Contacts (lead submissions)
- **Type Safety**: Zod schemas for runtime validation and TypeScript type generation

## Authentication and Authorization

Currently implements a **stateless approach** suitable for a portfolio/marketing website:

- No user authentication required for viewing portfolio
- Contact form submissions are open but validated
- Future-ready for authentication implementation if needed

## External Dependencies

The application integrates several key technologies:

- **Neon Database**: Serverless PostgreSQL provider for production data storage
- **GSAP**: Professional animation library for smooth, performant animations
- **Lenis**: Smooth scrolling library for enhanced user experience
- **Radix UI**: Accessible component primitives for consistent UI behavior
- **Unsplash**: External image hosting for portfolio project images

The architecture prioritizes performance, type safety, and user experience while maintaining simplicity for rapid MVP development and deployment.