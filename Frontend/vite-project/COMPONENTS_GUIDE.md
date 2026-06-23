# SmartHire ATS - Component Library Guide

A comprehensive guide to all reusable UI components in the SmartHire ATS frontend.

## 🎨 UI Components

### Button

A versatile button component with multiple variants and sizes.

**Location**: `src/components/ui/Button.tsx`

**Props**:
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  // ... extends HTMLButtonElement props
}
```

**Usage**:
```tsx
import Button from '@/components/ui/Button';
import { Plus } from 'lucide-react';

// Primary button
<Button>Click me</Button>

// With icon
<Button leftIcon={<Plus className="h-4 w-4" />}>
  Add Item
</Button>

// Loading state
<Button isLoading>Saving...</Button>

// Different variants
<Button variant="outline">Outline</Button>
<Button variant="destructive">Delete</Button>

// Different sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
```

---

### Input

Form input component with label, error handling, and icon support.

**Location**: `src/components/ui/Input.tsx`

**Props**:
```typescript
interface InputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  // ... extends HTMLInputElement props
}
```

**Usage**:
```tsx
import Input from '@/components/ui/Input';
import { Mail, Search } from 'lucide-react';

// Basic input
<Input 
  label="Email" 
  placeholder="Enter your email"
/>

// With icon
<Input 
  leftIcon={<Mail className="h-4 w-4" />}
  placeholder="Email address"
/>

// With error
<Input 
  label="Password"
  type="password"
  error="Password is required"
/>

// With React Hook Form
<Input 
  label="Username"
  {...register('username')}
  error={errors.username?.message}
/>
```

---

### Badge

Status indicator component with color variants.

**Location**: `src/components/ui/Badge.tsx`

**Props**:
```typescript
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  color?: string; // 'gray' | 'red' | 'yellow' | 'green' | 'blue' | 'purple' | 'emerald'
  className?: string;
}
```

**Usage**:
```tsx
import Badge from '@/components/ui/Badge';

// Variant-based
<Badge variant="success">Active</Badge>
<Badge variant="error">Failed</Badge>
<Badge variant="warning">Pending</Badge>

// Color-based
<Badge color="green">Hired</Badge>
<Badge color="blue">New</Badge>
<Badge color="purple">Interview</Badge>
```

---

### Card

Container component for content sections.

**Location**: `src/components/ui/Card.tsx`

**Components**:
- `Card` - Main container
- `CardHeader` - Header section
- `CardTitle` - Title text
- `CardDescription` - Description text
- `CardContent` - Main content area
- `CardFooter` - Footer section

**Usage**:
```tsx
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  CardContent,
  CardFooter 
} from '@/components/ui/Card';

<Card hover glass>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Main content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

---

### Modal

Dialog/modal component with animations.

**Location**: `src/components/ui/Modal.tsx`

**Props**:
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
}
```

**Usage**:
```tsx
import Modal from '@/components/ui/Modal';
import { useState } from 'react';

const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Create New Job"
  description="Fill in the details below"
  size="lg"
>
  <form>
    {/* Form content */}
  </form>
</Modal>
```

---

### Loader

Loading spinner component.

**Location**: `src/components/ui/Loader.tsx`

**Components**:
- `Loader` - Basic spinner
- `LoadingSpinner` - Spinner with text
- `PageLoader` - Full page loader

**Usage**:
```tsx
import Loader, { LoadingSpinner, PageLoader } from '@/components/ui/Loader';

// Basic loader
<Loader size="md" />

// With text
<LoadingSpinner text="Loading data..." />

// Full page
<PageLoader />

// Full screen overlay
<Loader fullScreen />
```

---

### EmptyState

Empty state placeholder component.

**Location**: `src/components/ui/EmptyState.tsx`

**Props**:
```typescript
interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}
```

**Usage**:
```tsx
import EmptyState from '@/components/ui/EmptyState';
import { Users } from 'lucide-react';

<EmptyState
  icon={Users}
  title="No candidates found"
  description="Try adjusting your search or filters"
  action={{
    label: 'Add Candidate',
    onClick: () => setModalOpen(true)
  }}
/>
```

---

## 🏗️ Layout Components

### Sidebar

Navigation sidebar with responsive behavior.

**Location**: `src/components/layout/Sidebar.tsx`

**Props**:
```typescript
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
```

**Features**:
- Responsive (drawer on mobile, fixed on desktop)
- Active route highlighting
- User profile section
- Animated transitions

---

### Navbar

Top navigation bar with search and actions.

**Location**: `src/components/layout/Navbar.tsx`

**Props**:
```typescript
interface NavbarProps {
  onMenuClick: () => void;
}
```

**Features**:
- Global search
- Theme toggle
- Notifications dropdown
- Logout button
- Responsive design

---

### DashboardLayout

Main layout wrapper for authenticated pages.

**Location**: `src/components/layout/DashboardLayout.tsx`

**Usage**:
```tsx
// Used in routes configuration
<DashboardLayout>
  <Outlet /> {/* Child routes render here */}
</DashboardLayout>
```

---

## 🎯 Usage Patterns

### Form with Validation

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
});

type FormData = z.infer<typeof schema>;

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
      />
      <Input
        label="Password"
        type="password"
        {...register('password')}
        error={errors.password?.message}
      />
      <Button type="submit">Login</Button>
    </form>
  );
}
```

---

### Data Table

```tsx
import { Card } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Edit, Trash2 } from 'lucide-react';

function DataTable({ data }) {
  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-6 py-4">{item.name}</td>
                <td className="px-6 py-4">
                  <Badge color={item.statusColor}>{item.status}</Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button size="sm" variant="ghost">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
```

---

### Modal Form

```tsx
import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

function CreateJobModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Create Job</Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Create New Job"
        description="Fill in the job details"
        size="lg"
      >
        <form className="space-y-4">
          <Input label="Job Title" placeholder="e.g. Senior Developer" />
          <Input label="Location" placeholder="e.g. Remote" />
          
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
```

---

### Animated Cards Grid

```tsx
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/Card';

function CardsGrid({ items }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card hover>
            <CardContent className="p-6">
              {/* Card content */}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
```

---

## 🎨 Styling Utilities

### cn() Helper

Combines class names with Tailwind merge:

```tsx
import { cn } from '@/lib/utils';

<div className={cn(
  'base-classes',
  condition && 'conditional-classes',
  className // from props
)} />
```

### Custom Utilities

Available in `index.css`:

```css
.glass {
  /* Glassmorphism effect */
}

.glass-card {
  /* Glass card with border and shadow */
}
```

---

## 🎯 Best Practices

### 1. Component Composition

```tsx
// ✅ Good - Composable
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// ❌ Bad - Monolithic
<Card title="Title" content="Content" />
```

### 2. Prop Spreading

```tsx
// ✅ Good - Flexible
<Input {...register('email')} error={errors.email?.message} />

// ❌ Bad - Rigid
<Input name="email" onChange={handleChange} value={value} />
```

### 3. Conditional Rendering

```tsx
// ✅ Good - Clear
{isLoading ? <Loader /> : <Content />}

// ✅ Good - With empty state
{data.length === 0 ? (
  <EmptyState title="No data" />
) : (
  <DataTable data={data} />
)}
```

### 4. Responsive Design

```tsx
// ✅ Good - Mobile first
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Content */}
</div>
```

---

## 📚 Additional Resources

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Lucide Icons**: https://lucide.dev/icons
- **Framer Motion**: https://www.framer.com/motion/
- **React Hook Form**: https://react-hook-form.com/
- **Zod**: https://zod.dev/

---

**Happy Coding!** 🚀
