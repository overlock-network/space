# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (or `pnpm dev`) - Runs Next.js with Turbopack for fast development
- **Build for production**: `npm run build` (or `pnpm build`) - Creates production build with Turbopack
- **Start production server**: `npm run start` - Serves the production build

## Architecture Overview

This is a Next.js 15 application using the App Router with TypeScript and Tailwind CSS. The project follows a modern React architecture with:

### Project Structure
- **App Router**: Using Next.js 13+ app directory structure at `src/app/`
- **Components**: Modular UI components in `src/components/` with shadcn/ui component library
- **Utilities**: Helper functions and utilities in `src/lib/`
- **Custom Hooks**: React hooks in `src/hooks/`

### Key Technologies
- **Next.js 15**: React framework with App Router and Turbopack
- **TypeScript**: Strict typing with path aliases (`@/*` maps to `src/*`)
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **shadcn/ui**: Modern component library built on Radix UI primitives
- **Lucide React**: Icon library for consistent iconography

### Component Architecture
The application uses a sidebar-based layout with:
- **AppSidebar**: Main navigation component with nested navigation sections
- **NavMain/NavProjects/NavSecondary/NavUser**: Modular navigation components
- **UI Components**: Reusable components in `src/components/ui/` following shadcn/ui patterns

### Configuration Files
- **components.json**: shadcn/ui configuration with New York style and Lucide icons
- **tsconfig.json**: TypeScript configuration with path mapping for `@/*` imports
- **next.config.ts**: Next.js configuration (currently minimal)

## Important Notes

- Uses pnpm as package manager (evidenced by pnpm-lock.yaml)
- All components use TypeScript with proper typing
- Follows shadcn/ui component patterns and naming conventions
- Uses Tailwind CSS with CSS variables for theming
- Components are client-side ("use client") where needed for interactivity