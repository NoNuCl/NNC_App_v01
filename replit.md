# Noor Nurturing Club

## Overview

Noor Nurturing Club is a faith-based educational platform designed to support Muslim children and teens (ages 7-16) and their parents in navigating emotions, identity, puberty, and adolescence. The website serves as the primary digital presence for this global institute, featuring program information, lead capture for waitlists, and educational content about their workshops.

The application follows a full-stack TypeScript architecture with a React frontend and Express backend, connected to a PostgreSQL database for lead management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for brand colors (soft blues, sage greens, muted golds)
- **Animations**: Framer Motion for page transitions and scroll animations
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints defined in shared route contracts
- **Validation**: Zod schemas shared between client and server for type-safe validation

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains table definitions
- **Migrations**: Drizzle Kit manages database migrations in `./migrations`
- **Current Tables**: `leads` table for capturing parent/guardian contact information

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database table definitions and Zod insert schemas
- `routes.ts`: API endpoint contracts with input/output types

This pattern ensures type safety across the full stack and prevents API contract drift.

### Build System
- Development: Vite dev server with HMR, proxied through Express
- Production: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`
- Key script: `script/build.ts` handles the production build process

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management
- **connect-pg-simple**: Session storage for potential future authentication

### Frontend Libraries
- **Radix UI**: Accessible, unstyled component primitives (dialogs, popovers, forms)
- **Embla Carousel**: Touch-friendly carousel component
- **date-fns**: Date formatting utilities

### Development Tools
- **Replit Vite Plugins**: Runtime error overlay, cartographer, dev banner for Replit-specific development experience

### Fonts
- Google Fonts: DM Sans (body text), Playfair Display (headings) loaded via CDN