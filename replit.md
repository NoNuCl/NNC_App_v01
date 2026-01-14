# Noor Nurturing Club

## Overview

Noor Nurturing Club is a faith-based educational platform for Muslim children and teens (ages 7-16) and their parents. The website helps families navigate emotions, identity, puberty, and adolescence with Islamic grounding. The flagship program is "Noor Within" - a 4-week emotional literacy workshop for girls ages 8-13.

The application is a full-stack TypeScript project with a React frontend and Express backend, using PostgreSQL for data storage. It follows a monorepo structure with shared code between client and server.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for page transitions and scroll effects
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite

The frontend lives in `client/src/` with pages in `pages/`, reusable components in `components/`, and UI primitives from shadcn in `components/ui/`.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Validation**: Zod schemas shared between client and server
- **API Structure**: RESTful endpoints defined in `server/routes.ts`

The backend serves the API and static files in production. In development, Vite handles the frontend with HMR.

### Shared Code
The `shared/` directory contains:
- `schema.ts`: Drizzle database schema and Zod validation schemas
- `routes.ts`: API route definitions with input/output types

This pattern ensures type safety across the full stack.

### Data Model
The primary entity is `leads` - storing program inquiries with fields for parent name, email, child age, phone, message, program interest, and cohort selection. Cohorts have capacity limits tracked in real-time.

### Build System
- Development: `tsx` runs the TypeScript server directly with Vite middleware
- Production: Custom build script using esbuild (server) and Vite (client)

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations and schema push via `npm run db:push`

### UI Component Library
- **shadcn/ui**: Pre-built accessible components using Radix UI primitives
- **Tailwind CSS**: Utility-first styling with custom theme configuration

### Key NPM Packages
- `@tanstack/react-query`: Server state management and caching
- `drizzle-orm` / `drizzle-zod`: Type-safe database operations
- `framer-motion`: Animation library
- `react-hook-form`: Form state management
- `wouter`: Client-side routing
- `zod`: Schema validation

### Fonts
- Google Fonts: DM Sans (body text), Playfair Display (headings)