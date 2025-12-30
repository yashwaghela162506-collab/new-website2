# Asia Grace Limited - AI-Powered Corporate Platform

## Overview

Asia Grace Limited is an enterprise-grade, AI-driven corporate platform for a Hong Kong-based technology company specializing in AI automation, algorithmic research, and enterprise software development. The application provides both a public-facing corporate website and an internal admin panel for managing users, services, subscriptions, and AI integrations.

The platform follows a full-stack TypeScript architecture with a React frontend, Express backend, PostgreSQL database, and AI integrations via OpenAI-compatible APIs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with Replit-specific development plugins
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching
- **UI Components**: shadcn/ui built on Radix primitives with Tailwind CSS
- **Styling**: Tailwind CSS with CSS variables supporting dark/light theme modes
- **Forms**: React Hook Form with Zod schema validation
- **Charts**: Recharts for data visualization in dashboards

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/*` prefix
- **Build**: esbuild for production bundling with selective dependency bundling for faster cold starts

### Database Layer
- **Database**: PostgreSQL (required - set DATABASE_URL environment variable)
- **ORM**: Drizzle ORM with drizzle-kit for schema migrations
- **Schema Location**: `shared/schema.ts` (shared types between frontend and backend)
- **Migration Command**: `npm run db:push` to sync schema changes

### Authentication System
- **Method**: JWT tokens stored in HTTP-only cookies
- **Password Security**: bcrypt with 12 salt rounds
- **Role-Based Access Control**: 8 roles (super_admin, director, finance_admin, operations_admin, support_admin, technical_admin, staff, client)
- **Protected Routes**: Middleware verifies JWT and role permissions
- **Session Secret**: Required via SESSION_SECRET environment variable

### AI Integration Layer
- **Provider**: OpenAI-compatible API (configurable base URL)
- **Environment Variables**: AI_INTEGRATIONS_OPENAI_API_KEY, AI_INTEGRATIONS_OPENAI_BASE_URL
- **Modules**:
  - `server/ai_integrations/chat/`: Conversation management with persistent storage
  - `server/ai_integrations/image/`: Image generation using gpt-image-1 model
  - `server/ai_integrations/batch/`: Rate-limited batch processing with retry logic

### Project Structure
```
client/src/          # React frontend application
  components/        # UI components (shadcn/ui + custom)
  pages/             # Route pages (home, login, dashboard, admin)
  lib/               # Utilities (auth, theme, query client)
  hooks/             # Custom React hooks
server/              # Express backend
  ai_integrations/   # AI modules (chat, image, batch)
  routes.ts          # API route definitions
  storage.ts         # Database operations
  db.ts              # Database connection
shared/              # Shared code between frontend/backend
  schema.ts          # Drizzle database schema and Zod validators
```

### Key Commands
- `npm run dev`: Start development server with hot reload
- `npm run build`: Build production bundle
- `npm run start`: Run production server
- `npm run db:push`: Push schema changes to database

## External Dependencies

### Required Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)
- `SESSION_SECRET`: JWT signing secret (required)
- `AI_INTEGRATIONS_OPENAI_API_KEY`: OpenAI API key for AI features
- `AI_INTEGRATIONS_OPENAI_BASE_URL`: Custom OpenAI-compatible API endpoint (optional)

### Third-Party Services
- **OpenAI API**: Chat completions and image generation
- **PostgreSQL**: Primary database (provision via Replit or external provider)
- **Resend**: Email API for transactional emails (OTP, welcome, notifications)
  - Requires `RESEND_API_KEY` secret to send real emails
  - Free tier: 3,000 emails/month
  - Without API key, emails are logged but not actually sent (simulation mode)

### Key NPM Dependencies
- `drizzle-orm` + `pg`: Database ORM and PostgreSQL driver
- `jsonwebtoken` + `bcrypt`: Authentication
- `openai`: AI API client
- `@tanstack/react-query`: Data fetching and caching
- `@radix-ui/*`: Accessible UI primitives
- `tailwindcss`: Utility-first CSS framework
- `zod`: Schema validation (shared between frontend forms and backend API)