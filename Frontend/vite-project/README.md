# SmartHire ATS - Frontend

A modern, production-ready Applicant Tracking System (ATS) built with React, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **React Router DOM** - Routing
- **TanStack Query** - Server State Management
- **Zustand** - Client State Management
- **React Hook Form** - Form Management
- **Zod** - Schema Validation
- **Framer Motion** - Animations
- **Recharts** - Data Visualization
- **Lucide React** - Icons
- **Axios** - HTTP Client
- **React Hot Toast** - Notifications

## ✨ Features

### Authentication
- ✅ Login & Register pages
- ✅ JWT token handling
- ✅ Protected routes
- ✅ Persistent sessions

### Dashboard
- ✅ Statistics cards with real-time data
- ✅ Hiring analytics charts
- ✅ Recent candidates overview
- ✅ Upcoming interviews
- ✅ Activity timeline

### Jobs Module
- ✅ Job listing with search & filters
- ✅ Create/Edit/Delete jobs
- ✅ Status badges (Open, Closed, Draft)
- ✅ Pagination support
- ✅ Responsive table view

### Candidates Module
- ✅ Candidate cards/grid view
- ✅ Candidate profile pages
- ✅ Resume upload UI
- ✅ Skill tags
- ✅ Status pipeline (New → Screening → Interview → Offer → Hired)
- ✅ Search and filtering

### UI Components
- ✅ Reusable Button component
- ✅ Modal/Dialog
- ✅ Input fields with validation
- ✅ Badge/Status indicators
- ✅ Card components
- ✅ Loading states
- ✅ Empty states
- ✅ Toast notifications

### Design Features
- ✅ Dark/Light mode toggle
- ✅ Glassmorphism effects
- ✅ Smooth animations
- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Collapsible sidebar
- ✅ Modern gradient backgrounds
- ✅ Custom scrollbars

## 📁 Project Structure

```
src/
├── api/                    # API client and services
│   ├── client.ts          # Axios instance with interceptors
│   ├── auth.ts            # Authentication APIs
│   ├── jobs.ts            # Jobs APIs
│   ├── candidates.ts      # Candidates APIs
│   ├── interviews.ts      # Interviews APIs
│   └── dashboard.ts       # Dashboard APIs
├── components/            # Reusable components
│   ├── ui/               # UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Loader.tsx
│   │   └── EmptyState.tsx
│   └── layout/           # Layout components
│       ├── Sidebar.tsx
│       ├── Navbar.tsx
│       └── DashboardLayout.tsx
├── pages/                # Page components
│   ├── auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── Dashboard.tsx
│   ├── Jobs.tsx
│   └── Candidates.tsx
├── routes/               # Routing configuration
│   ├── index.tsx
│   └── ProtectedRoute.tsx
├── store/                # Zustand stores
│   ├── authStore.ts
│   └── themeStore.ts
├── types/                # TypeScript types
│   └── index.ts
├── lib/                  # Utility functions
│   └── utils.ts
├── constants/            # App constants
│   └── index.ts
├── App.tsx              # Main app component
└── main.tsx             # Entry point
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm/yarn
- Backend API running on `http://localhost:8000`

### Installation

1. **Clone the repository**
```bash
cd Frontend/vite-project
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` file:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

4. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#0ea5e9)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#eab308)
- **Error**: Red (#ef4444)
- **Gray Scale**: Tailwind default grays

### Typography
- **Font Family**: System fonts (Inter, SF Pro, Segoe UI)
- **Headings**: Bold, larger sizes
- **Body**: Regular weight, readable sizes

### Spacing
- Consistent spacing scale (4px base unit)
- Generous padding in cards and containers
- Proper gap between elements

## 🔐 Authentication Flow

1. User enters credentials on Login page
2. API validates and returns JWT token
3. Token stored in localStorage and Zustand store
4. Axios interceptor adds token to all requests
5. Protected routes check authentication status
6. Automatic logout on 401 responses

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Features Implementation

### State Management
- **Zustand** for global state (auth, theme)
- **TanStack Query** for server state (API data)
- **React Hook Form** for form state

### API Integration
- Centralized Axios client with interceptors
- Automatic token injection
- Error handling with toast notifications
- Request/response logging

### Form Validation
- Zod schemas for type-safe validation
- React Hook Form integration
- Real-time error messages
- Accessible form fields

### Performance
- Code splitting with React Router
- Lazy loading for routes
- Optimized re-renders
- Debounced search inputs

## 🚧 Coming Soon

- [ ] Interviews module with calendar
- [ ] Analytics dashboard with advanced charts
- [ ] Settings page with profile management
- [ ] Notifications system
- [ ] File upload with drag & drop
- [ ] Advanced filtering and sorting
- [ ] Export data functionality
- [ ] Email templates
- [ ] Bulk actions
- [ ] Activity logs

## 🤝 API Integration

This frontend is designed to work with the FastAPI backend. Ensure the backend is running and accessible at the URL specified in `.env`.

### API Endpoints Used
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `GET /api/v1/auth/me` - Get current user
- `GET /api/v1/jobs/` - List jobs
- `POST /api/v1/jobs/` - Create job
- `GET /api/v1/candidates/` - List candidates
- `POST /api/v1/candidates/` - Create candidate
- `GET /api/v1/interviews/` - List interviews
- `GET /api/v1/dashboard/stats` - Dashboard statistics

## 📝 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use meaningful variable names

### Component Structure
```tsx
// 1. Imports
import React from 'react';

// 2. Types/Interfaces
interface Props {
  // ...
}

// 3. Component
const Component: React.FC<Props> = ({ prop }) => {
  // 4. Hooks
  const [state, setState] = useState();
  
  // 5. Functions
  const handleClick = () => {};
  
  // 6. Render
  return <div>...</div>;
};

// 7. Export
export default Component;
```

### Styling
- Use Tailwind utility classes
- Create custom utilities in `index.css` when needed
- Use `cn()` helper for conditional classes
- Follow mobile-first approach

## 🐛 Troubleshooting

### Common Issues

**Issue**: API requests failing
- Check if backend is running
- Verify `VITE_API_BASE_URL` in `.env`
- Check browser console for CORS errors

**Issue**: Dark mode not working
- Clear localStorage
- Check theme toggle in navbar
- Verify Tailwind dark mode configuration

**Issue**: Build errors
- Delete `node_modules` and reinstall
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check TypeScript errors: `npm run build`

## 📄 License

This project is part of the SmartHire ATS system.

## 👥 Contributing

1. Follow the code style guidelines
2. Write meaningful commit messages
3. Test your changes thoroughly
4. Update documentation as needed

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
