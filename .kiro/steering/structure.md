# Project Structure

## Directory Layout

```
the-referee-ai/
├── .git/                     # Git repository
├── .kiro/                    # Kiro framework configuration
│   └── steering/             # AI assistant guidance documents
├── .next/                    # Next.js build output (auto-generated)
├── .vercel/                  # Vercel deployment config (auto-generated)
├── prisma/                   # Database schema and migrations
│   ├── schema.prisma         # Database schema definition
│   └── migrations/           # Database migration files
├── public/                   # Static assets
│   ├── images/               # Image assets
│   ├── icons/                # Icon files
│   └── favicon.ico           # Site favicon
├── src/                      # Source code
│   ├── app/                  # Next.js App Router pages
│   │   ├── (dashboard)/      # Dashboard route group
│   │   ├── api/              # API routes
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout component
│   │   └── page.tsx          # Home page
│   ├── components/           # Reusable UI components
│   │   ├── ui/               # Base UI components
│   │   ├── forms/            # Form components
│   │   ├── layout/           # Layout components
│   │   └── features/         # Feature-specific components
│   ├── lib/                  # Utility libraries
│   │   ├── utils.ts          # General utilities
│   │   ├── validations.ts    # Zod schemas
│   │   ├── ai.ts             # AI integration
│   │   └── db.ts             # Database connection
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript type definitions
│   └── constants/            # Application constants
├── tests/                    # Test files
│   ├── __mocks__/            # Test mocks
│   ├── components/           # Component tests
│   └── api/                  # API tests
├── docs/                     # Documentation
│   ├── api.md                # API documentation
│   ├── deployment.md         # Deployment guide
│   └── contributing.md       # Contribution guidelines
├── .env.local                # Environment variables (local)
├── .env.example              # Environment variables template
├── .eslintrc.json            # ESLint configuration
├── .gitignore                # Git ignore rules
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies and scripts
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── README.md                 # Project documentation
└── vercel.json               # Vercel deployment config
```

## Code Organization Principles

### Component Architecture
- **Atomic Design**: Components organized by complexity (atoms → molecules → organisms)
- **Feature-Based**: Group related components by feature/domain
- **Reusability**: Shared components in `/components/ui/`
- **Composition**: Prefer composition over inheritance

### File Naming Conventions
- **Components**: PascalCase (e.g., `DecisionCard.tsx`)
- **Utilities**: camelCase (e.g., `formatDecision.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.ts`)
- **Types**: PascalCase with descriptive names (e.g., `DecisionAnalysis.ts`)

### Import Organization
```typescript
// 1. React and Next.js imports
import React from 'react'
import { NextPage } from 'next'

// 2. Third-party libraries
import { clsx } from 'clsx'
import { z } from 'zod'

// 3. Internal utilities and hooks
import { cn } from '@/lib/utils'
import { useDecision } from '@/hooks/useDecision'

// 4. Components (external to internal)
import { Button } from '@/components/ui/button'
import { DecisionForm } from '@/components/features/decision-form'

// 5. Types and constants
import type { Decision } from '@/types/decision'
import { DECISION_TYPES } from '@/constants/decisions'
```

### API Route Structure
```
src/app/api/
├── decisions/
│   ├── route.ts              # GET, POST /api/decisions
│   └── [id]/
│       ├── route.ts          # GET, PUT, DELETE /api/decisions/[id]
│       └── analyze/
│           └── route.ts      # POST /api/decisions/[id]/analyze
├── auth/
│   └── [...nextauth]/
│       └── route.ts          # NextAuth.js configuration
└── health/
    └── route.ts              # Health check endpoint
```

## Development Standards

### Code Quality
- **TypeScript**: Strict mode enabled, no `any` types
- **ESLint**: Airbnb configuration with custom rules
- **Prettier**: Consistent code formatting
- **Husky**: Pre-commit hooks for quality checks

### Testing Strategy
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: API route testing
- **E2E Tests**: Playwright for critical user flows
- **Coverage**: Minimum 80% code coverage

### Performance Guidelines
- **Bundle Analysis**: Regular bundle size monitoring
- **Image Optimization**: Next.js Image component usage
- **Code Splitting**: Dynamic imports for large components
- **Caching**: Appropriate cache headers and strategies

### Accessibility Standards
- **WCAG 2.1 AA**: Compliance target
- **Semantic HTML**: Proper element usage
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Readers**: ARIA labels and descriptions