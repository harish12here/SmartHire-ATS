# 🚀 SmartHire ATS - Quick Start Guide

Get your SmartHire ATS frontend up and running in 5 minutes!

## ⚡ Installation (3 Steps)

### 1. Install Dependencies
```bash
cd d:\projects\SmartHire_ATS\Frontend\vite-project
npm install
```

### 2. Configure Environment
The `.env` file is already created with default settings:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

### 3. Start Development Server
```bash
npm run dev
```

**Done!** Open http://localhost:5173 in your browser 🎉

---

## 🎯 What You Get

### ✅ Complete Pages
- **Login** (`/login`) - Authentication with validation
- **Register** (`/register`) - User registration
- **Dashboard** (`/dashboard`) - Analytics and overview
- **Jobs** (`/jobs`) - Job management with CRUD
- **Candidates** (`/candidates`) - Candidate tracking
- **Interviews** (`/interviews`) - Interview scheduling
- **Settings** (`/settings`) - User preferences

### ✅ Features
- 🎨 Dark/Light mode toggle
- 📱 Fully responsive design
- 🔐 JWT authentication
- 🎭 Smooth animations
- 🎯 Form validation
- 🔔 Toast notifications
- 📊 Charts and analytics
- 🎪 Modal dialogs
- 🔍 Search and filters

---

## 🎨 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Framework |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Vite | Build Tool |
| React Router | Routing |
| TanStack Query | Data Fetching |
| Zustand | State Management |
| Framer Motion | Animations |
| Recharts | Charts |
| React Hook Form | Forms |
| Zod | Validation |

---

## 📁 Key Files

```
src/
├── App.tsx                    # Main app with routing
├── main.tsx                   # Entry point
├── index.css                  # Global styles
│
├── pages/                     # All pages
│   ├── Dashboard.tsx          # Main dashboard
│   ├── Jobs.tsx              # Jobs management
│   ├── Candidates.tsx        # Candidates list
│   └── auth/Login.tsx        # Login page
│
├── components/ui/             # Reusable components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   └── Modal.tsx
│
├── api/                       # API integration
│   ├── client.ts             # Axios setup
│   └── auth.ts               # Auth endpoints
│
└── store/                     # State management
    ├── authStore.ts          # Auth state
    └── themeStore.ts         # Theme state
```

---

## 🎮 Try It Out

### 1. View the Dashboard
Navigate to: http://localhost:5173/dashboard

You'll see:
- Statistics cards
- Hiring trends chart
- Candidate pipeline
- Recent activity

### 2. Test Dark Mode
Click the moon/sun icon in the top navbar to toggle themes.

### 3. Explore Jobs
Go to: http://localhost:5173/jobs

Features:
- Search jobs
- Filter by status
- Create new job (modal)
- View job details

### 4. Check Candidates
Go to: http://localhost:5173/candidates

Features:
- Grid view of candidates
- Search by name/skills
- Filter by status
- View candidate cards

---

## 🔧 Common Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build           # Build for production
npm run preview         # Preview production build

# Code Quality
npm run lint            # Check code quality
```

---

## 🎨 Customization

### Change Primary Color

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-darker-color',
    // ...
  }
}
```

### Add New Page

1. Create file in `src/pages/YourPage.tsx`
2. Add route in `src/routes/index.tsx`
3. Add navigation in `src/components/layout/Sidebar.tsx`

### Add New API Endpoint

1. Add function in `src/api/yourService.ts`
2. Use in component with TanStack Query:
```tsx
const { data } = useQuery({
  queryKey: ['key'],
  queryFn: yourApi.getData
});
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Dependencies Error
```bash
rm -rf node_modules package-lock.json
npm install
```

### API Not Connecting
1. Check backend is running on port 8000
2. Verify `VITE_API_BASE_URL` in `.env`
3. Check browser console for errors

---

## 📚 Documentation

- **Full Setup Guide**: `SETUP_GUIDE.md`
- **Component Library**: `COMPONENTS_GUIDE.md`
- **Main README**: `README.md`

---

## 🎯 Next Steps

1. ✅ **Start the dev server** - You're already here!
2. 📖 **Read the docs** - Check out the guides above
3. 🎨 **Customize the theme** - Make it yours
4. 🔌 **Connect to backend** - Integrate with your API
5. 🚀 **Build features** - Start developing!

---

## 💡 Quick Tips

### Authentication
```tsx
// Login is handled automatically
// Token stored in localStorage
// Protected routes redirect to /login
```

### State Management
```tsx
// Auth state
const { user, isAuthenticated } = useAuthStore();

// Theme
const { theme, setTheme } = useThemeStore();
```

### API Calls
```tsx
// Using TanStack Query
const { data, isLoading } = useQuery({
  queryKey: ['jobs'],
  queryFn: jobsApi.getJobs
});
```

### Forms
```tsx
// With React Hook Form + Zod
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema)
});
```

---

## 🎉 You're All Set!

Your SmartHire ATS frontend is ready to go. Start building amazing recruitment experiences!

### Need Help?
- Check the documentation files
- Review the code examples
- Inspect the existing components
- Look at the API integration

**Happy Coding!** 🚀

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
