# Technology Stack

## Frontend Framework
- **Next.js 14**: React framework with App Router for modern web applications
- **React 18**: Component-based UI library with latest features
- **TypeScript**: Type-safe JavaScript for enhanced developer experience

## Styling & UI
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Tailwind UI Components**: Professional component library
- **Headless UI**: Unstyled, accessible UI components
- **Lucide React**: Modern icon library

## Backend & API
- **Next.js Server Actions**: Serverless server-side functions
- **Google Gemini 2.5 Flash**: Free AI model for decision analysis
- **Zod**: Runtime type validation for API schemas

## Database & Storage
- **Vercel Postgres**: Serverless PostgreSQL database
- **Prisma**: Type-safe database ORM
- **Vercel Blob**: File storage for reports and exports

## Development Tools
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **Husky**: Git hooks for code quality
- **TypeScript**: Static type checking

## Deployment & Infrastructure
- **Vercel**: Hosting and deployment platform
- **Vercel Analytics**: Performance monitoring
- **Vercel Speed Insights**: Core web vitals tracking

## Common Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Run ESLint
npm run type-check      # Run TypeScript checks

# Database
npx prisma generate     # Generate Prisma client
npx prisma db push      # Push schema changes
npx prisma studio       # Open database GUI

# Testing
npm run test            # Run test suite
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Generate coverage report

# Deployment
vercel                  # Deploy to Vercel
vercel --prod          # Deploy to production
```

## Environment Variables
```bash
# Required for production
GEMINI_API_KEY=         # Google Gemini API key (free)
DATABASE_URL=           # Postgres connection string
NEXTAUTH_SECRET=        # Authentication secret
NEXTAUTH_URL=           # Application URL
```

## Performance Standards
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Lighthouse Score**: 90+ across all metrics
- **Bundle Size**: < 250KB initial load
- **API Response**: < 500ms average response time