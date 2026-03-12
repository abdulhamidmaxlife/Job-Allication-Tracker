# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A job application tracking system built with Next.js 16 (App Router), TypeScript, MongoDB, and better-auth for authentication.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Tech Stack

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Database**: MongoDB (dual setup with MongoClient + Mongoose)
- **Authentication**: better-auth with MongoDB adapter
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **UI Components**: Radix UI primitives via shadcn/ui
- **Icons**: lucide-react

## Architecture

### Database Layer (`lib/db.ts`)

The project uses **both** MongoDB native client and Mongoose:
- **MongoClient**: Used by better-auth adapter for authentication collections
- **Mongoose**: Available for application data models with connection caching

Connection caching pattern prevents connection exhaustion in Next.js development mode by storing the Mongoose connection in a global variable.

### Authentication (`lib/auth.ts`)

Uses better-auth with MongoDB adapter:
- Email/password authentication enabled
- Configured to use the native MongoDB client for auth collections
- Requires `BETTER_AUTH_SECRET` environment variable

### Application Structure

```
app/                    # Next.js App Router
├── page.tsx           # Landing page
├── layout.tsx         # Root layout with Navbar
├── sign-in/          # Sign in page
├── sign-up/          # Sign up page
└── dash-board/       # Dashboard page

components/            # React components
├── ui/               # shadcn/ui component library
└── Navbar.tsx        # Global navigation component

lib/                   # Core utilities and configuration
├── auth.ts           # better-auth setup
├── db.ts             # MongoDB/Mongoose connection
└── utils.ts          # Shared utilities
```

### Path Aliases

TypeScript is configured with `@/*` pointing to the project root, enabling imports like:
```typescript
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/auth"
```

## Environment Variables

Required variables (set in `.env.local`):

```bash
# MongoDB Configuration (choose one approach)
# Option 1: Individual fields
MONGO_USER=your_user
MONGO_PASSWORD=your_password
MONGO_DB_NAME=job-tracker

# Option 2: Full URI
MONGO_URI=mongodb://localhost:27017/job-tracker

# Authentication
BETTER_AUTH_SECRET=your_secret_key
```

## Key Patterns

### Database Connection
Always import `connectDB` before using Mongoose models to ensure connection is established:
```typescript
import { connectDB } from "@/lib/db"
await connectDB()
```

### Authentication
The auth instance is exported from `lib/auth.ts` and should be used for all authentication operations.

### Component Styling
Components use Tailwind CSS v4 with the shadcn/ui design system. Follow existing patterns for consistent styling across the application.
