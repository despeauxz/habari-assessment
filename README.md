# Email Dashboard - README

## Overview
A React-based email dashboard application with search, filtering, pagination, and authentication features.

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

## Getting Started

### 1. Clone the Repository
```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. API Configuration
The app connects to the API at `https://test-api.squadinc.co/email-list/v1` to retrieve:
- Available endpoints
- Login credentials
- Configuration details

### 4. Run the Application
```bash
npm start
# or
yarn start
```

The app will open at `http://localhost:3000`

### 5. Authentication
Use the credentials provided by the API endpoint to sign in. Authentication is token-based with a mocked flow for demonstration purposes.

## Features
- **Search**: Debounced search across email fields
- **Filtering**: Filter emails by status/category
- **Pagination**: Client-side pagination for optimal performance
- **Authentication**: Mock token-based auth flow with sign-in/sign-out

## Tech Stack
- React with TypeScript
- CSS Modules/Tailwind CSS (utility-first approach)
- React Query for data fetching and caching
- React Router for navigation

## Performance Optimizations
- **Debounced search** (300ms delay) to reduce unnecessary API calls
- **Memoization** using `useMemo` and `React.memo` for expensive computations
- **Lazy loading** for route-based code splitting
- **Background refetching** with React Query for stale data updates
- **Virtualization** (if needed) for large lists

## Key Design Decisions

### Pagination Approach
**Client-side pagination** was chosen because:
- Faster navigation between pages (no network latency)
- Better UX with instant page transitions
- Suitable for datasets of moderate size
- Enables offline-first capabilities with cached data

### Caching Strategy
- React Query handles automatic caching and background refetching
- 5-minute stale time for email list data
- Optimistic updates for better perceived performance

## Project Structure
```
src/
├── components/     # Reusable UI components
├── pages/          # Route pages
├── hooks/          # Custom React hooks
├── services/       # API integration
├── utils/          # Helper functions
└── types/          # TypeScript definitions
```

## Testing
```bash
npm test
# or
yarn test
```

## Build for Production
```bash
npm run build
# or
yarn build
```

## Demo
[Live Demo Link] (if deployed)

---

**Note**: This implementation prioritizes clean code architecture, type safety, and user experience while maintaining reasonable performance for typical email list sizes.