# SmartHire ATS Frontend - Complete Setup Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **Git** (for version control)
- A modern web browser (Chrome, Firefox, Safari, or Edge)

## 🚀 Quick Start

### Step 1: Navigate to Project Directory

```bash
cd d:\projects\SmartHire_ATS\Frontend\vite-project
```

### Step 2: Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

This will install all required packages including:
- React 19
- TypeScript
- Tailwind CSS
- React Router DOM
- TanStack Query
- Zustand
- Framer Motion
- Recharts
- And more...

### Step 3: Configure Environment Variables

Create a `.env` file in the project root (already created):

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_APP_NAME=SmartHire ATS
VITE_APP_VERSION=1.0.0
```

**Important**: Make sure your backend API is running on `http://localhost:8000`

### Step 4: Start Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173`

## 🎯 First Time Setup Checklist

- [ ] Node.js and npm installed
- [ ] Dependencies installed successfully
- [ ] `.env` file configured
- [ ] Backend API running
- [ ] Development server started
- [ ] Browser opened to `http://localhost:5173`

## 🔧 Available Scripts

### Development
```bash
npm run dev          # Start development server with hot reload
```

### Production Build
```bash
npm run build        # Build for production
npm run preview      # Preview production build locally
```

### Code Quality
```bash
npm run lint         # Run ESLint to check code quality
```

## 📁 Project Structure Overview

```
src/
├── api/                    # API integration layer
│   ├── client.ts          # Axios instance with interceptors
│   ├── auth.ts            # Authentication endpoints
│   ├── jobs.ts            # Jobs endpoints
│   ├── candidates.ts      # Candidates endpoints
│   ├── interviews.ts      # Interviews endpoints
│   └── dashboard.ts       # Dashboard endpoints
│
├── components/            # Reusable React components
│   ├── ui/               # Base UI components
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
│
├── pages/                # Page components (routes)
│   ├── auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── Dashboard.tsx
│   ├── Jobs.tsx
│   ├── Candidates.tsx
│   ├── Interviews.tsx
│   └── Settings.tsx
│
├── routes/               # Routing configuration
│   ├── index.tsx
│   └── ProtectedRoute.tsx
│
├── store/                # State management (Zustand)
│   ├── authStore.ts
│   └── themeStore.ts
│
├── types/                # TypeScript type definitions
│   └── index.ts
│
├── lib/                  # Utility functions
│   └── utils.ts
│
├── constants/            # App-wide constants
│   └── index.ts
│
├── App.tsx              # Main app component
├── main.tsx             # Application entry point
└── index.css            # Global styles with Tailwind
```

## 🎨 Features Included

### ✅ Authentication System
- Login page with form validation
- Register page with password confirmation
- JWT token management
- Protected routes
- Persistent sessions with localStorage
- Automatic logout on token expiration

### ✅ Dashboard
- Statistics cards with animations
- Hiring trends line chart
- Candidate pipeline pie chart
- Recent candidates list
- Today's interviews schedule
- Responsive grid layout

### ✅ Jobs Management
- Job listing table
- Search and filter functionality
- Create job modal
- Status badges (Open, Closed, Draft)
- Responsive design
- Empty states

### ✅ Candidates Management
- Candidate cards grid view
- Search by name, position, or skills
- Filter by status
- Skill tags display
- Contact information
- Social links (LinkedIn, GitHub)
- Status pipeline tracking

### ✅ Interviews Management
- Timeline view grouped by date
- Interview type indicators (Video, Phone, On-site, Technical)
- Status tracking (Scheduled, Completed, Cancelled)
- Meeting links
- Interviewer information
- Duration display

### ✅ Settings
- Profile management
- Password change
- Two-factor authentication toggle
- Email notification preferences
- Theme switcher (Light/Dark/System)
- Tabbed interface

### ✅ UI/UX Features
- Dark mode support
- Smooth animations with Framer Motion
- Glassmorphism effects
- Responsive design (Mobile, Tablet, Desktop)
- Loading states
- Empty states
- Toast notifications
- Custom scrollbars
- Hover effects

## 🔐 Authentication Flow

1. **Login Process**:
   - User enters email and password
   - Form validation with Zod schema
   - API call to `/api/v1/auth/login`
   - JWT token received and stored
   - User redirected to dashboard

2. **Token Management**:
   - Token stored in localStorage
   - Axios interceptor adds token to all requests
   - Automatic logout on 401 responses
   - Token persists across page refreshes

3. **Protected Routes**:
   - Routes wrapped with `ProtectedRoute` component
   - Checks authentication status
   - Redirects to login if not authenticated

## 🎨 Theming System

The app supports three theme modes:

1. **Light Mode**: Clean, bright interface
2. **Dark Mode**: Easy on the eyes, modern look
3. **System**: Follows OS preference

Theme is managed by Zustand store and persists across sessions.

### Customizing Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... more shades
    900: '#0c4a6e',
  },
}
```

## 🔌 API Integration

### Base Configuration

The API client is configured in `src/api/client.ts`:

```typescript
const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Request Interceptor

Automatically adds JWT token to requests:

```typescript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('smarthire_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Response Interceptor

Handles errors and shows toast notifications:

```typescript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Logout and redirect to login
    }
    toast.error(error.response?.data?.detail || 'An error occurred');
    return Promise.reject(error);
  }
);
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 768px (Single column, hamburger menu)
- **Tablet**: 768px - 1024px (Two columns, collapsible sidebar)
- **Desktop**: > 1024px (Full layout, persistent sidebar)

## 🐛 Troubleshooting

### Issue: Dependencies won't install

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Port 5173 already in use

**Solution**:
```bash
# Kill the process using port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- --port 3000
```

### Issue: API requests failing with CORS error

**Solution**:
- Ensure backend has CORS enabled
- Check `VITE_API_BASE_URL` in `.env`
- Verify backend is running on correct port

### Issue: Dark mode not working

**Solution**:
```bash
# Clear localStorage
localStorage.clear()

# Refresh the page
```

### Issue: Build fails with TypeScript errors

**Solution**:
```bash
# Check for type errors
npm run build

# Fix errors in reported files
# Common issues:
# - Missing type definitions
# - Incorrect prop types
# - Unused variables
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Environment Variables for Production

Make sure to set these in your hosting platform:

```
VITE_API_BASE_URL=https://your-api-domain.com/api/v1
```

## 📚 Learning Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zustand](https://github.com/pmndrs/zustand)
- [Framer Motion](https://www.framer.com/motion/)

## 🤝 Support

If you encounter any issues:

1. Check this guide first
2. Review the main README.md
3. Check browser console for errors
4. Verify backend API is running
5. Check network tab for failed requests

## 📝 Next Steps

After setup, you can:

1. **Customize the theme** - Edit Tailwind config
2. **Add new pages** - Create components in `src/pages/`
3. **Add new API endpoints** - Extend `src/api/` files
4. **Customize components** - Modify `src/components/ui/`
5. **Add new features** - Follow existing patterns

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Development server starts without errors
- [ ] Login page loads correctly
- [ ] Can toggle between light/dark mode
- [ ] Dashboard displays with mock data
- [ ] Navigation between pages works
- [ ] Sidebar opens/closes on mobile
- [ ] Forms validate correctly
- [ ] Toast notifications appear
- [ ] Responsive design works on different screen sizes

---

**Congratulations!** 🎉 Your SmartHire ATS frontend is now set up and ready for development!
