# M365 Copilot Fast

A super fast version of M365 Copilot built with modern web technologies for optimal performance.

## Tech Stack

- **Next.js 15** with Turbopack for ultra-fast development and builds
- **TypeScript** for type safety and better developer experience
- **React Query (TanStack Query)** for efficient data fetching and caching
- **Drizzle ORM** with SQLite for lightweight, fast database operations
- **FluentUI V9** for Microsoft-consistent design components
- **CSS Modules** for scoped, maintainable styling
- **next-themes** for seamless light/dark mode switching

## Features

- 🚀 **Ultra-fast performance** with Turbopack and optimized React Query caching
- 💬 **Real-time chat interface** with Microsoft Copilot-inspired design
- 🎨 **FluentUI V9 components** for consistent Microsoft 365 look and feel
- 🌙 **Dark/Light mode** with smooth theme transitions
- 📱 **Responsive design** for desktop and mobile devices
- 🗄️ **Local SQLite database** for fast data storage and retrieval
- 🔍 **Type-safe** database operations with Drizzle ORM

## Getting Started

### Prerequisites

- Node.js 18+
- Yarn package manager

### Installation

1. Install dependencies:
```bash
yarn install
```

2. Generate database schema:
```bash
yarn db:generate
```

3. Push schema to database:
```bash
yarn db:push
```

4. Start the development server:
```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Available Scripts

- `yarn dev` - Start development server with Turbopack
- `yarn build` - Build for production
- `yarn start` - Start production server
- `yarn lint` - Run ESLint
- `yarn db:generate` - Generate database migrations
- `yarn db:push` - Push schema to database
- `yarn db:migrate` - Run database migrations
- `yarn db:studio` - Open Drizzle Studio (database GUI)

## Project Structure

```
src/
├── app/                    # Next.js app router
├── components/
│   └── ui/                # Reusable UI components
├── lib/
│   ├── db/                # Database schema and connection
│   └── providers/         # React providers (Query, Theme, FluentUI)
└── styles/                # Global styles
```

## Performance Optimizations

- **Turbopack** for 10x faster builds and HMR
- **React Query** with optimized stale-time and caching strategies
- **CSS Modules** for minimal CSS bundle sizes
- **SQLite** for sub-millisecond database queries
- **Next.js 15** with latest React optimizations

## License

MIT