# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## User Preferences DO NOT DELETE 
- Always review your plan before you make changes to code
- Wait for me to approve the plan before making changes to code files 
- Ask questions to clarify 
- Do not jump ahead or add extra things unless you ask 
- Use javascript over typescript where possible
- Always review code changes by file name when complete 

## Styling preferences
- Simple/Minimal and condensed UI

## Environment 
- Running in WSL terminal on Windows computer - cannot execute direct commands
- DO NOT use PHP artisan commands through WSL environment

## Development Commands

**Frontend Development:**
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run build:ssr` - Build with SSR support
- `npm run lint` - Run ESLint with auto-fix
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

**Backend Development:**
- `composer dev` - Start all services (server, queue, vite) concurrently
- `composer dev:ssr` - Start with SSR server (server, queue, logs, ssr)
- `composer test` - Run PHP tests (PHPUnit/Pest)

**Code Quality:**
- ESLint configuration with Vue + TypeScript rules and Prettier integration
- Laravel Pint for PHP code formatting

## Project Overview

Laravel + Vue.js + Inertia SPA application with two main features:
1. **Notemate** - Code change tracker that associates code changes with features/tasks
2. **Shopbuddy** - Terminal-like interface with command registry system for app interactions

### Tech Stack
- **Backend**: PHP 8.2, Laravel 12, MySQL (SQLite for development)
- **Frontend**: Vue 3 with Composition API, TypeScript strict mode
- **SPA Layer**: Inertia.js 2.1 with SSR support (port 13714)
- **State Management**: Pinia 3.0 stores
- **UI Framework**: Reka UI 2.4 components, Tailwind CSS v4, Lucide icons
- **Build System**: Vite 7.0 with Laravel Vite plugin
- **Authentication**: Laravel Fortify with two-factor authentication
- **Routing**: Laravel Wayfinder generates TypeScript route definitions

## Architecture

### Inertia.js SPA Pattern
- Server-side routing with client-side rendering (no traditional API layer)
- Controllers return Inertia responses with props instead of JSON
- SSR enabled for better SEO and initial load performance
- Routes automatically typed via Wayfinder

### Authentication System
- Laravel Fortify with comprehensive 2FA support
- Auth pages: Login, Register, Password Reset, 2FA Challenge
- Settings pages: Profile, Password, Two-Factor Authentication
- User model includes two-factor authentication columns

### Frontend Architecture
- **Component Organization**: Feature-based structure with shared UI components
- **Layouts**: Hierarchical layout system (App → Sidebar → Page specific)
- **State Management**: Pinia stores for complex state (e.g., `shopbuddy.store.js`)
- **Type Safety**: Full TypeScript with strict mode, path aliases (`@/*` → `resources/js/*`)
- **Styling**: CSS custom properties for theming, light/dark mode support

### Key Feature Patterns

**Shopbuddy Terminal Interface:**
- Command structure: `sb [prefix] [command] [subcommand]`
- Components: `Shopbuddy.vue`, `ShopbuddyInput.vue`, `ShopbuddyOutput.vue`
- Logic: `useShopbuddy.js` composable handles command parsing and execution
- State: `shopbuddy.store.js` manages command prefixes and terminal state
- Registry: Commands defined in hierarchical structure in `useShopbuddy.js`

**Notemate Code Tracking:**
- Database: `notemate_codefolders` table tracks project paths and working status
- Layout: `NotemateLayout.vue` with dedicated route at `/notemate`
- Architecture: Designed for file watching, comment injection, and feature association

### Component Patterns
- **UI Components**: Located in `resources/js/components/ui/` following shadcn/ui patterns
- **Composition API**: Use `<script setup>` with TypeScript interfaces for props
- **Class Variants**: Utilize class-variance-authority for component variants
- **Composables**: Shared reactive logic in `resources/js/composables/`

### Database Schema
- **Users**: Enhanced with two-factor authentication columns
- **Notemate**: `notemate_codefolders` table with path tracking and working status
- **Standard Laravel**: Cache, jobs, sessions, and personal access tokens tables

### File Organization
**Backend Structure:**
- `app/Http/Controllers/` - Auth and Settings controllers with Inertia responses
- `app/Models/` - Eloquent models (User, NotemateCodefolder)
- `routes/` - Organized by feature (web.php, auth.php, settings.php)

**Frontend Structure:**
- `resources/js/features/` - Feature-specific components (notemate/, shopbuddy/)
- `resources/js/components/ui/` - Shared UI component library
- `resources/js/layouts/` - Layout components (App, Auth, Settings)
- `resources/js/pages/` - Inertia page components
- `resources/js/composables/` - Shared reactive logic
- `resources/js/routes/` - Generated TypeScript route definitions