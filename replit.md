# Overview

This is a full-stack e-commerce application built with React on the frontend and Express.js on the backend. The application provides a complete shopping experience with product browsing, cart management, user authentication, and payment processing through Stripe. It includes both customer-facing features and admin dashboard capabilities for managing products, categories, orders, and reviews.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React SPA**: Built with React 18 using Vite as the build tool for fast development and optimized production builds
- **Routing**: Uses Wouter for lightweight client-side routing with pages for home, products, checkout, dashboards, and product details
- **State Management**: Context API for authentication (AuthContext) and shopping cart (CartContext), with React Query for server state management
- **UI Framework**: Shadcn/ui component library with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Authentication**: Firebase Authentication for user management with Google OAuth support

## Backend Architecture
- **Express.js Server**: RESTful API with middleware for JSON parsing, CORS handling, and request logging
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations and schema management
- **Storage Pattern**: Repository pattern with IStorage interface and MemStorage implementation for data access abstraction
- **API Structure**: Modular route handlers for categories, products, orders, reviews, and user management
- **Error Handling**: Centralized error middleware with proper HTTP status codes and JSON responses

## Data Storage
- **Database**: PostgreSQL with Neon serverless hosting for scalable cloud database
- **Schema**: Well-defined tables for users, products, categories, orders, order items, and reviews with proper relationships
- **ORM**: Drizzle ORM provides type-safe queries, schema validation with Zod, and automatic migration generation
- **Session Management**: Connect-pg-simple for PostgreSQL-backed session storage

## Authentication & Authorization
- **Frontend Auth**: Firebase Authentication handles user registration, login, and session management
- **Backend Integration**: User data synchronized between Firebase and internal database for order/review associations
- **Role-based Access**: Admin flag in user table enables administrative features and dashboard access
- **Session Persistence**: Secure session cookies with PostgreSQL storage for authenticated requests

## Payment Processing
- **Stripe Integration**: Full payment flow with Stripe Elements for secure card processing
- **Payment Intent API**: Server-side payment intent creation with automatic confirmation
- **Checkout Flow**: Multi-step checkout with shipping information, tax calculation, and order confirmation
- **Order Management**: Complete order lifecycle from cart to payment to fulfillment tracking

# External Dependencies

## Payment Services
- **Stripe**: Payment processing with React Stripe.js for frontend integration and server-side API for payment intents

## Authentication
- **Firebase**: User authentication, registration, and Google OAuth provider integration

## Database & Hosting
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling and automatic scaling
- **Drizzle Kit**: Database migrations and schema management tooling

## UI & Design
- **Shadcn/ui**: Pre-built accessible components built on Radix UI primitives
- **Radix UI**: Headless UI components for complex interactions (dialogs, dropdowns, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Fast build tool with HMR and optimized production builds
- **TypeScript**: Type safety across the entire application stack
- **React Query**: Server state management with caching, background updates, and error handling
- **React Hook Form**: Form state management with validation
- **Date-fns**: Date manipulation and formatting utilities