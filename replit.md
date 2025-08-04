# ByteVibe Digitals - E-commerce Solutions

## Overview

ByteVibe Digitals is a full-stack digital agency website specializing in e-commerce solutions for artisans, small retailers, and handmade brands. The application is built as a modern React-based single-page application with Express.js backend, showcasing the agency's services through an elegant, mobile-first design. The site features a portfolio of case studies, detailed service offerings, and contact capabilities, all optimized for conversion and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **Animation**: Framer Motion for smooth page transitions and micro-interactions
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Build System**: esbuild for production bundling
- **API Structure**: RESTful API design with /api prefix for all routes

### Component Architecture
- **Layout Components**: Navbar, Footer, and Header components for consistent structure
- **UI Components**: Reusable component library with Card, Button, Badge, and form components
- **Page Components**: Route-specific components for Home, Services, Portfolio, About, and Contact
- **Utility Components**: AnimatedSection for scroll-triggered animations, ServiceCard and PortfolioCard for content display

### Data Layer
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Management**: Centralized schema definitions in `/shared/schema.ts`
- **Storage Interface**: Abstract storage layer supporting both in-memory and database implementations
- **Type Safety**: Full TypeScript integration with Drizzle-Zod for runtime validation

### Styling System
- **Design Tokens**: CSS custom properties for colors, spacing, and typography
- **Component Variants**: Class Variance Authority (CVA) for systematic component styling
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Brand Colors**: Custom brand color palette with blue primary colors

## External Dependencies

### Core Frameworks
- **@vitejs/plugin-react**: React plugin for Vite development server
- **express**: Web application framework for Node.js
- **react**: Frontend library for building user interfaces
- **typescript**: Static type checking for JavaScript

### Database & ORM
- **@neondatabase/serverless**: Neon database driver for serverless PostgreSQL
- **drizzle-orm**: TypeScript ORM with SQL-like query builder
- **drizzle-kit**: CLI tools for database migrations and schema management

### UI & Styling
- **@radix-ui/react-***: Accessible component primitives (dialogs, dropdowns, forms, etc.)
- **tailwindcss**: Utility-first CSS framework
- **framer-motion**: Animation library for React components
- **class-variance-authority**: Utility for creating component variants
- **clsx**: Utility for conditional CSS classes

### Development Tools
- **@tanstack/react-query**: Data fetching and caching library
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **wouter**: Minimalist routing for React applications
- **zod**: TypeScript-first schema validation library

### Build & Development
- **vite**: Fast build tool and development server
- **esbuild**: JavaScript bundler for production builds
- **tsx**: TypeScript execution engine for Node.js
- **@replit/vite-plugin-runtime-error-modal**: Development error handling for Replit environment

The architecture emphasizes type safety, developer experience, and performance while maintaining a clean separation of concerns between presentation, business logic, and data access layers.