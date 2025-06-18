# Discount Caskets E-commerce Platform

## Overview

This is a full-stack e-commerce platform for selling caskets at discounted prices. The application provides a user-friendly interface for browsing caskets by category, viewing detailed product information, and requesting quotes. Built with React frontend, Express backend, and PostgreSQL database using Drizzle ORM.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Radix UI with shadcn/ui component library
- **Styling**: Tailwind CSS with custom color scheme
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware
- **Logging**: Custom request/response logging middleware

### Database Layer
- **Database**: PostgreSQL (configured for Neon serverless)
- **ORM**: Drizzle ORM with type-safe queries
- **Schema**: Shared schema definitions with Zod validation
- **Migrations**: Drizzle Kit for database migrations

## Key Components

### Product Management
- Product catalog with categories (metal, wood, premium)
- Product details with pricing, materials, and color options
- Image handling for product display
- Featured products functionality

### Quote System
- Customer quote request form with validation
- Contact information collection
- Casket type selection
- Additional notes support

### User Interface
- Responsive design with mobile-first approach
- Component-based architecture with reusable UI elements
- Accessible design patterns using Radix UI primitives
- Toast notifications for user feedback

### Data Models
```typescript
// Core entities
- products: Product catalog with pricing and specifications
- quotes: Customer quote requests
- users: User authentication system
```

## Data Flow

1. **Product Browsing**: Client fetches products via REST API, filtered by category
2. **Product Details**: Individual product data retrieved by ID
3. **Quote Submission**: Form data validated client-side and server-side before storage
4. **State Management**: TanStack Query handles caching, synchronization, and background updates

## External Dependencies

### Frontend Dependencies
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI primitives
- **@hookform/resolvers**: Form validation integration
- **wouter**: Lightweight routing
- **tailwindcss**: Utility-first CSS framework

### Backend Dependencies
- **drizzle-orm**: Type-safe SQL ORM
- **@neondatabase/serverless**: PostgreSQL serverless driver
- **express**: Web application framework
- **zod**: Schema validation library

### Development Tools
- **typescript**: Type checking
- **vite**: Build tool and dev server
- **tsx**: TypeScript execution
- **esbuild**: Fast JavaScript bundler

## Deployment Strategy

### Development Environment
- Vite dev server for frontend hot reloading
- tsx for TypeScript execution in development
- PostgreSQL database with Drizzle migrations

### Production Build
1. Frontend: Vite builds React app to static assets
2. Backend: esbuild bundles server code for production
3. Database: Drizzle migrations applied via `db:push` command

### Hosting Configuration
- Replit deployment with autoscaling
- Port 5000 for development, port 80 for production
- Static file serving for built frontend assets
- Environment variables for database connection

### Database Setup
- PostgreSQL 16 module enabled in Replit
- Connection via DATABASE_URL environment variable
- Schema migrations managed through Drizzle Kit

## Changelog
- June 18, 2025. Initial setup
- June 18, 2025. Added actual casket images replacing placeholders:
  - Elegant Silver Metal casket image
  - Mahogany Wood casket image  
  - Pure White Metal casket image
  - Memorial display casket for hero section
  - Configured server to serve uploaded assets from attached_assets folder

## User Preferences

Preferred communication style: Simple, everyday language.